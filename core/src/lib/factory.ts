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

import Settings from "./Settings.js";
import type { LoggerFactory as ILoggerFactory, Logger } from "./api.js";
import { LogLevel } from "./api.js";

/**
 * {Logger} implementation that reduces all logger defined methods to a given
 * {LoggingStrategy}.
 *
 * @private
 * @class StrategyDelegateLogger
 * @implements {Logger}
 */
class StrategyDelegateLogger implements Logger {
	constructor(private namespace: string) {}

	/* eslint-disable @typescript-eslint/no-explicit-any */
	error(message?: any, ...optionalParams: any[]): void {
		Settings.LogStrategy.digest(
			this.namespace,
			LogLevel.ERROR,
			new Date(),
			message,
			...optionalParams
		);
	}
	info(message?: any, ...optionalParams: any[]): void {
		Settings.LogStrategy.digest(
			this.namespace,
			LogLevel.INFO,
			new Date(),
			message,
			...optionalParams
		);
	}
	log(message?: any, ...optionalParams: any[]): void {
		Settings.LogStrategy.digest(
			this.namespace,
			LogLevel.LOG,
			new Date(),
			message,
			...optionalParams
		);
	}
	trace(message?: any, ...optionalParams: any[]): void {
		Settings.LogStrategy.digest(
			this.namespace,
			LogLevel.TRACE,
			new Date(),
			message,
			...optionalParams
		);
	}
	warn(message?: any, ...optionalParams: any[]): void {
		Settings.LogStrategy.digest(
			this.namespace,
			LogLevel.WARN,
			new Date(),
			message,
			...optionalParams
		);
	}
	/* eslint-enable @typescript-eslint/no-explicit-any */
}

/**
 * Logger factory that uses returns {StrategyDelegateLogger}. This factory also caches each logger
 * instance it ever created before.
 * It supports also the case that the namespace passed in is not a valid or an empty string. In this
 * case a predefined string is the configured namespace. The reason why this is supported is that
 * raising an error and potentially causing a whole application to fail to initialize just because of
 * a malformed namespace is simply overcome by checking logs for distinct namespace that is used instead.
 * Thus the implementation should behave defensive, not offensive.
 *
 * @export
 * @class LoggerFactoryImpl
 * @implements {ILoggerFactory}
 */
export class DelegateLoggerFactory implements ILoggerFactory {
	/**
	 * The namespace used when no namespace was given when calling the factory to obtain a logger
	 *
	 * @memberof DelegateLoggerFactory
	 */
	public rootNamespace = "_root__";

	private loggerCache: { [namespace: string]: Logger | undefined } = {};

	private sanitizeNamespace(ns: string): string {
		return ns.length ? ns : this.rootNamespace;
	}

	private createLogger(namespace: string): Logger {
		return new StrategyDelegateLogger(namespace);
	}

	// The Logger delegates all of the work the the configured Settings.LogStrategy
	public getLogger(namespace: string): Logger {
		const ns = this.sanitizeNamespace(namespace);

		let logger = this.loggerCache[ns];
		if (!logger) {
			logger = this.createLogger(ns);
			this.loggerCache[ns] = logger;
		}
		return logger;
	}
}

// Singleton approach at module level
export const LoggerFactory = new DelegateLoggerFactory();
