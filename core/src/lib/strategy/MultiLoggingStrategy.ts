// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

import type { LogLevel, LoggingStrategy } from "../api.js";

/**
 * Class that spreads a single digest call to multiple logging strategies
 *
 * @export
 * @class MultiLoggingStrategy
 * @implements {LoggingStrategy}
 */
export class MultiLoggingStrategy implements LoggingStrategy {
	private strategies: LoggingStrategy[];

	constructor(...strategies: LoggingStrategy[]) {
		this.strategies = strategies;
	}

	digest(
		namespace: string,
		level: LogLevel,
		date: Date,
		message?: any, // oxlint-disable-line typescript/no-explicit-any
		...optionalParams: any[] // oxlint-disable-line typescript/no-explicit-any
	): void {
		this.strategies.forEach(strategy =>
			// oxlint-disable-next-line typescript/no-unsafe-argument -- see the signature above
			strategy.digest(namespace, level, date, message, ...optionalParams)
		);
	}
}
