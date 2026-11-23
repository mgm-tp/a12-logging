// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

/**
 * Groups exports so that clients can import all stuff from "index"
 * instead of reaching deeper into the library
 */

export * from "./lib/api.js";
export { LoggerFactory } from "./lib/factory.js";
export { Settings } from "./lib/Settings.js";
export * from "./lib/strategy/ConsoleStrategies.js";
export * from "./lib/strategy/MinLogLevelLoggingStrategy.js";
export * from "./lib/strategy/MultiLoggingStrategy.js";
