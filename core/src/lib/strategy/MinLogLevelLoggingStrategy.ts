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

import { Settings } from "../Settings.js";
import type { LogLevel, LoggingStrategy } from "../api.js";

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
		message?: any, // eslint-disable-line @typescript-eslint/no-explicit-any
		...optionalParams: any[] // eslint-disable-line @typescript-eslint/no-explicit-any
	): void {
		if (this.logLevel > level) {
			return;
		}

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
