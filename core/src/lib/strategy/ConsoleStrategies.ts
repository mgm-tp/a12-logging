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
 * 1. Open-Source License – EUPL v1.2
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
 * THIS SOFTWARE IS PROVIDED “AS IS” AND WITHOUT WARRANTY OF ANY KIND,
 * WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NON-INFRINGEMENT, EXCEPT WHERE SUCH DISCLAIMERS ARE HELD TO BE
 * LEGALLY INVALID. SEE THE RESPECTIVE LICENSE TEXT FOR DETAILS.
 */

import type { LoggingStrategy } from "../api.js";
import { LogLevel } from "../api.js";
import { isFunction } from "../util.js";

import { MinLogLevelLoggingStrategy } from "./MinLogLevelLoggingStrategy.js";

/**
 * Options for the console logging strategy
 *
 * @export
 * @interface ConsoleOptions
 */
export interface ConsoleOptions {
	/**
	 * Pass a boolean or a callback function to hint the strategy whether
	 * the namespace should be passed to Console before the message or not.
	 *
	 * Please note that in case the callback function invocation results in an error,
	 * the implementation will resort to its default value, which is "true".
	 *
	 * @memberof ConsoleOptions
	 */
	outputNamespace?: boolean | ((ns: string) => boolean);
	/**
	 *
	 * Pass a function, a single namespace or a list of namespaces to specify which namespaces should be omitted.
	 *
	 * @memberof ConsoleOptions
	 */
	filterNamespace?: ((ns: string, level: LogLevel) => boolean) | string | string[];
}

/**
 * Default ConsoleOptions which will be used in case none have been passed to respective
 * constructor function.
 */
export function getDefaultConsoleOptions(): ConsoleOptions {
	return { outputNamespace: true };
}

/**
 * LoggingStrategy that delegates to a given console instance
 *
 * @export
 * @class BaseConsoleLoggingStrategy
 * @implements {LoggingStrategy}
 */
export class BaseConsoleLoggingStrategy implements LoggingStrategy {
	constructor(
		private console: Console,
		private options: ConsoleOptions = getDefaultConsoleOptions()
	) {}

	/**
	 * Utility method that is capable to reduce "outputNamespace" option of two option instances
	 * to a boolean value. In the course of that it may recursively call itself.
	 *
	 * @private
	 * @static
	 * @param {string} namespace the namespace the check may be based on in case "outputNamespace"
	 * option is a callback function
	 * @param {ConsoleOptions} options
	 * @param {ConsoleOptions} [fallback]
	 * @returns {boolean}
	 * @memberof BaseConsoleLoggingStrategy
	 */
	private static determineOutputNamespaceOption(
		namespace: string,
		options: ConsoleOptions,
		fallback?: ConsoleOptions
	): boolean {
		if (isFunction(options.outputNamespace)) {
			try {
				return options.outputNamespace(namespace);
			} catch {
				if (fallback) {
					return BaseConsoleLoggingStrategy.determineOutputNamespaceOption(namespace, fallback);
				} else {
					return false;
				}
			}
		} else if (options.outputNamespace === undefined) {
			return true;
		} else {
			return options.outputNamespace;
		}
	}

	/**
	 * Decides based on (constructor) given console options whether the current digest
	 * call must pass the namespace to console or not
	 *
	 * @protected
	 * @param {string} namespace
	 * @returns {boolean}
	 * @memberof BaseConsoleLoggingStrategy
	 */
	protected mustOutputNamespace(namespace: string): boolean {
		return BaseConsoleLoggingStrategy.determineOutputNamespaceOption(
			namespace,
			this.options,
			getDefaultConsoleOptions()
		);
	}

	protected skipNamespace(namespace: string, logLevel: LogLevel): boolean {
		if (Array.isArray(this.options.filterNamespace)) {
			return this.options.filterNamespace.includes(namespace);
		} else if (isFunction(this.options.filterNamespace)) {
			return this.options.filterNamespace(namespace, logLevel);
		} else {
			return namespace === this.options.filterNamespace;
		}
	}

	digest(
		namespace: string,
		level: LogLevel,
		_date: Date,
		message?: any, // eslint-disable-line @typescript-eslint/no-explicit-any
		...optionalParams: any[] // eslint-disable-line @typescript-eslint/no-explicit-any
	): void {
		if (this.skipNamespace(namespace, level)) {
			return;
		}

		// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
		let method: Function;

		switch (level) {
			case LogLevel.TRACE:
				method = this.console.trace;
				break;

			case LogLevel.LOG:
				method = this.console.log;
				break;

			case LogLevel.INFO:
				method = this.console.info;
				break;

			case LogLevel.WARN:
				method = this.console.warn;
				break;

			case LogLevel.ERROR:
				method = this.console.error;
				break;
			default:
				return;
		}

		// Order: (Namespace), Message, (Optional Parameters)
		const callArgs = [];

		if (this.mustOutputNamespace(namespace)) {
			callArgs.push(namespace);
		}

		callArgs.push(message);

		if (optionalParams.length) {
			callArgs.push(...optionalParams);
		}

		method.apply(this.console, callArgs);
	}
}

/**
 * Like BaseConsoleLoggingStrategy but with additional awareness of a minimum log level.
 *
 * @export
 * @class ConsoleLoggingStrategy
 * @extends {MinLogLevelLoggingStrategy}
 * @see {BaseConsoleLoggingStrategy}
 */
export class ConsoleLoggingStrategy extends MinLogLevelLoggingStrategy {
	constructor(console: Console, logLevel?: LogLevel, options?: ConsoleOptions) {
		super(new BaseConsoleLoggingStrategy(console, options), logLevel);
	}
}
