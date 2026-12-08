/**
 * Low-precision Sun and Moon geometry for the Earth Observatory.
 *
 * Sun: Meeus, Astronomical Algorithms ch. 25 (about 0.01° accuracy).
 * Moon: leading terms of Meeus ch. 47 (a few tenths of a degree).
 * These are calculated positions, not observations, and are labelled so in the UI.
 *
 * Scene frame: equatorial inertial. +x toward the March equinox, +y toward the
 * north celestial pole, +z = -(equatorial y). Right ascension therefore runs from
 * +x toward -z, which matches the east-longitude direction of a three.js
 * SphereGeometry with an equirectangular texture, so the Earth mesh simply
 * rotates about +y by the Greenwich sidereal angle.
 */
import { greenwichMeanSiderealTime, julianDayUTC } from '../astronomy/index.js';

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;
const norm360 = (d) => ((d % 360) + 360) % 360;
const norm180 = (d) => ((d + 180) % 360 + 360) % 360 - 180;
const centuries = (date) => (julianDayUTC(date) - 2451545.0) / 36525;
const meanObliquity = (T) => 23.439291 - 0.0130042 * T;

function eclipticToEquatorial(lonDeg, latDeg, epsDeg) {
  const l = lonDeg * DEG, b = latDeg * DEG, e = epsDeg * DEG;
  const ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
  const dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
  return { ra: norm360(ra * RAD), dec: dec * RAD };
}

export function sunPosition(date) {
  const T = centuries(date);
  const L0 = 280.46646 + 36000.76983 * T;
  const M = (357.52911 + 35999.05029 * T) * DEG;
  const C = (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
  const omega = (125.04 - 1934.136 * T) * DEG;
  const lambda = L0 + C - 0.00569 - 0.00478 * Math.sin(omega);
  const eps = meanObliquity(T) + 0.00256 * Math.cos(omega);
  return { eclipticLongitude: norm360(lambda), ...eclipticToEquatorial(lambda, 0, eps) };
}

export function moonPosition(date) {
  const T = centuries(date);
  const Lp = 218.3164477 + 481267.88123421 * T;
  const D = (297.8501921 + 445267.1114034 * T) * DEG;
  const M = (357.5291092 + 35999.0502909 * T) * DEG;
  const Mp = (134.9633964 + 477198.8675055 * T) * DEG;
  const F = (93.2720950 + 483202.0175233 * T) * DEG;
  const s = Math.sin, c = Math.cos;
  const lon = Lp + 6.288774 * s(Mp) + 1.274027 * s(2 * D - Mp) + 0.658314 * s(2 * D) + 0.213618 * s(2 * Mp)
    - 0.185116 * s(M) - 0.114332 * s(2 * F) + 0.058793 * s(2 * D - 2 * Mp) + 0.057066 * s(2 * D - M - Mp)
    + 0.053322 * s(2 * D + Mp) + 0.045758 * s(2 * D - M);
  const lat = 5.128122 * s(F) + 0.280602 * s(Mp + F) + 0.277693 * s(Mp - F) + 0.173237 * s(2 * D - F)
    + 0.055413 * s(2 * D - Mp + F) + 0.046271 * s(2 * D - Mp - F) + 0.032573 * s(2 * D + F);
  const distanceKm = 385000.56 - 20905.355 * c(Mp) - 3699.111 * c(2 * D - Mp) - 2955.968 * c(2 * D) - 569.925 * c(2 * Mp);
  return { eclipticLongitude: norm360(lon), eclipticLatitude: lat, distanceKm, ...eclipticToEquatorial(lon, lat, meanObliquity(T)) };
}

/** Unit vector in the scene frame for an equatorial direction. */
export function equatorialToScene(raDeg, decDeg) {
  const ra = raDeg * DEG, dec = decDeg * DEG;
  return { x: Math.cos(dec) * Math.cos(ra), y: Math.sin(dec), z: -Math.cos(dec) * Math.sin(ra) };
}

/** Angle (radians) to rotate the Earth mesh about +y. */
export const earthRotation = (date) => greenwichMeanSiderealTime(date) * DEG;

/** Point on Earth with the Sun at the zenith. Longitude is east-positive, -180..180. */
export function subsolarPoint(date) {
  const sun = sunPosition(date);
  return { lat: sun.dec, lon: norm180(sun.ra - greenwichMeanSiderealTime(date)) };
}

/** Moon phase from the Sun–Moon ecliptic elongation. */
export function moonPhase(date) {
  const elongation = norm360(moonPosition(date).eclipticLongitude - sunPosition(date).eclipticLongitude);
  const names = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
  return { elongation, illumination: (1 - Math.cos(elongation * DEG)) / 2, name: names[Math.floor(((elongation + 22.5) % 360) / 45)] };
}

/** Sun altitude (degrees, geometric, no refraction) at a location. */
export function sunAltitude(date, latDeg, lonDeg) {
  const sun = sunPosition(date);
  const hourAngle = (greenwichMeanSiderealTime(date) + lonDeg - sun.ra) * DEG;
  const lat = latDeg * DEG, dec = sun.dec * DEG;
  return Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(hourAngle)) * RAD;
}

/** Mean solar time (hours, 0–24) from the longitude only; ignores the equation of time. */
export const meanSolarHours = (date, lonDeg) => ((date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600 + lonDeg / 15) % 24 + 24) % 24;

export function twilightLabel(altitudeDeg) {
  if (altitudeDeg > 0) return 'Daylight';
  if (altitudeDeg > -6) return 'Civil twilight';
  if (altitudeDeg > -12) return 'Nautical twilight';
  if (altitudeDeg > -18) return 'Astronomical twilight';
  return 'Night';
}
