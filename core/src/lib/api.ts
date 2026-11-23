// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

/**
 * Logger to be obtained from a {LoggerFactory}. Specified are methods which relate to {LogLevel}s, one for each level.
 * Whether the data passed in is logged or not depends on the logging system. That said the logging system may modify,
 * persist or print the data anywhere. That is outside of the scope of this interface.
 *
 * @export
 * @interface Logger
 */
export interface Logger {
	/* oxlint-disable typescript/no-explicit-any -- mirrors the console API, which this line ships against */
	error(message?: any, ...optionalParams: any[]): void;
	info(message?: any, ...optionalParams: any[]): void;
	log(message?: any, ...optionalParams: any[]): void;
	trace(message?: any, ...optionalParams: any[]): void;
	warn(message?: any, ...optionalParams: any[]): void;
	/* oxlint-enable typescript/no-explicit-any */
}

/**
 * Definition of the levels of severity.
 *
 * @export
 * @enum {number}
 */
export enum LogLevel {
	/**
	 * Most detailed severity. Messages logged at that level should provide context when investigating
	 * log records with a severity of warn or error.
	 */
	TRACE = 1,

	/**
	 * Messages at that level should provide diagnosis information helpful to technical staff
	 */
	LOG = 2,

	/**
	 * Messages at that level should provide information about regular events happening in the application
	 * and or library. For error analysis, those can be taken into account to see whether normal operations
	 * took place or not in regard to the error circumstance.
	 */
	INFO = 3,
	/**
	 * Messages at that level should make aware that some irregularity is encountered. From an application
	 * level point of view an example would be the be loss of network access and thus buffering of data
	 * locally until the connection is usable again.
	 */
	WARN = 4,

	/**
	 * Messages at that level should signal that a certain operation cannot proceed and no failover is possible.
	 */
	ERROR = 5
}

/**
 * Classes implementing this interface will get served with data from a {Logger} at a single point.
 * Their purpose is to decide how data is processed further. With this approach facades may be built
 * which hide log message transportation to different destinations, e.g. to console and to a websocket.
 *
 * @export
 * @interface LoggingStrategy
 */
export interface LoggingStrategy {
	/**
	 * Single point of contact where log data should be digested.
	 *
	 * @param {string} namespace The namespace the logger that captured the data is registered for
	 * @param {LogLevel} level The severity
	 * @param {*} [message] The data of any type, usually a string or an error.
	 * It can also be an template string that needs to be interpolated with the data passed as following parameters.
	 * Please note that this is outside of the scope of this interface and considered an implementation detail.
	 * @param {...any[]} optionalParams Further data to get logged. See message parameter for another
	 * role this data can serve
	 * @memberof LoggingStrategy
	 */
	digest(
		namespace: string,
		level: LogLevel,
		date: Date,
		message?: any, // oxlint-disable-line typescript/no-explicit-any
		...optionalParams: any[] // oxlint-disable-line typescript/no-explicit-any
	): void;
}

/**
 * A factory that returns a {Logger} for a given namespace. It is implementation specific whether
 * a logger is returned or an error raised when a namespace is not present.
 *
 * @export
 * @interface LoggerFactory
 */
export interface LoggerFactory {
	getLogger(namespace: string): Logger;
}
