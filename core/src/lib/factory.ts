// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

import type { LoggerFactory as ILoggerFactory, Logger } from "./api.js";
import { LogLevel } from "./api.js";
import Settings from "./Settings.js";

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

	/* oxlint-disable typescript/no-explicit-any, typescript/no-unsafe-argument -- mirrors the console API, which this line ships against */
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
	/* oxlint-enable typescript/no-explicit-any, typescript/no-unsafe-argument */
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
