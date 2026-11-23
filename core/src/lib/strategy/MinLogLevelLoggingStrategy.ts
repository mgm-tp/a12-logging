// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

import type { LogLevel, LoggingStrategy } from "../api.js";
import { Settings } from "../Settings.js";

/**
 * Delegates to a given LoggingStrategy if configured LogLevel allows to do so
 *
 * Default log level will be LOG
 *
 * @export
 * @class MinLogLevelLoggingStrategy
 * @implements {LoggingStrategy}
 */
export class MinLogLevelLoggingStrategy implements LoggingStrategy {
	constructor(
		private delegate: LoggingStrategy,
		private _logLevel?: LogLevel
	) {}

	digest(
		namespace: string,
		level: LogLevel,
		date: Date,
		message?: any, // oxlint-disable-line typescript/no-explicit-any
		...optionalParams: any[] // oxlint-disable-line typescript/no-explicit-any
	): void {
		if (this.logLevel > level) {
			return;
		}

		// oxlint-disable-next-line typescript/no-unsafe-argument -- see the signature above
		this.delegate.digest(namespace, level, date, message, ...optionalParams);
	}

	public set logLevel(logLevel: LogLevel) {
		this._logLevel = logLevel;
	}

	public get logLevel(): LogLevel {
		if (this._logLevel === undefined) {
			return Settings.LogLevel;
		} else {
			return this._logLevel;
		}
	}
}
