/*
 * SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
 *
 * Copyright (c) 2012-2026 mgm technology partners GmbH
 *
 * Dual License
 * ------------
 * This source file is part of the mgm A12 Platform and available under
 * a choice of two different licenses:
 *
 * 1. Open-Source License - EUPL v1.2
 *    You may redistribute and/or modify this file under the terms of the
 *    European Union Public License, version 1.2 - see https://eupl.eu/.
 *
 * 2. Commercial License
 *    Alternatively, you may obtain a commercial license from
 *    mgm technology partners GmbH, that permits use of this software
 *    under different terms (including support and maintenance services).
 *
 *    Please contact a12-license@mgm-tp.com for more information.
 *
 * You must select and comply with exactly one of the above license options.
 *
 * Warranty Disclaimer (applies to either option)
 * ----------------------------------------------
 * THIS SOFTWARE IS PROVIDED "AS IS" AND WITHOUT WARRANTY OF ANY KIND,
 * WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NON-INFRINGEMENT, EXCEPT WHERE SUCH DISCLAIMERS ARE HELD TO BE
 * LEGALLY INVALID. SEE THE RESPECTIVE LICENSE TEXT FOR DETAILS.
 */

/**
 * Logger to be obtained from a {@link LoggerFactory}. Specified are methods which relate to {@link LogLevel}s, one for each level.
 * Whether the data passed in is logged or not depends on the logging system.
 */
export interface Logger {
	error(...messages: unknown[]): void;
	info(...messages: unknown[]): void;
	log(...messages: unknown[]): void;
	trace(...messages: unknown[]): void;
	warn(...messages: unknown[]): void;
}

/**
 * The levels of severity supported by the logging system. Levels are ordered by severity (from least to most severe)
 */
export const LOG_LEVELS = ["trace", "log", "info", "warn", "error"] as const;

/**
 * Definition of the levels of severity.
 *
 * - "trace": Most detailed severity. Messages logged at that level should provide context when investigating
 * log records with a severity of "warn" or "error".
 * - "log": Messages at that level should provide diagnosis information helpful to technical staff
 * - "info": Messages at that level should provide information about regular events happening in the application
 * and or library. For error analysis, those can be taken into account to see whether normal operations
 * took place or not in regard to the error circumstance.
 * - "warn": Messages at that level should make aware that some irregularity is encountered. From an application
 * level point of view an example would be the be loss of network access and thus buffering of data
 * locally until the connection is usable again.
 * - "error": Messages at that level should signal that a certain operation cannot proceed and no failover is possible.
 */
export type LogLevel = (typeof LOG_LEVELS)[number];

/**
 * Classes implementing this interface will get served with data from a {@link Logger} at a single point.
 * Their purpose is to decide how data is processed further. With this approach facades may be built
 * which hide log message transportation to different destinations, e.g. to console and to a websocket.
 */
export interface LoggingStrategy {
	/**
	 * Single point of contact where log data should be digested.
	 */
	digest(namespace: string, level: LogLevel, date: Date, ...messages: unknown[]): void;
}

/**
 * A factory that returns a {Logger} for a given namespace. It is implementation specific whether
 * a logger is returned or an error raised when a namespace is not present.
 */
export interface ILoggerFactory {
	getLogger(namespace: string): Logger;
}
