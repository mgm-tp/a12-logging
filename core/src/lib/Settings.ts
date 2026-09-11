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

import { LogLevel } from "../api.js";

import type { LoggingStrategy } from "./api.js";
import { DiscardStrategy } from "./strategy/DiscardStrategy.js";

interface IGlobalLogSettings {
	level?: LogLevel;
	strategy?: LoggingStrategy;
}

/**
 * The Application Global Configuration Interface
 */
export interface ISettingsRegistry {
	/**
	 *
	 * Configures the GLobal LogLevel which may used by Strategies to determine
	 * whether to output or not
	 */
	LogLevel: LogLevel;

	/**
	 * Resets the LogLevel
	 */
	resetLogLevel(): void;

	/**
	 * Configures the Root LogStrategy
	 */
	LogStrategy: LoggingStrategy;

	/**
	 * Resets the LogStrategy
	 */
	resetLogStrategy(): void;

	readonly DefaultStrategy: LoggingStrategy;

	readonly DefaultLogLevel: LogLevel;

	/**
	 *
	 * returns true if the specified logLevel is equal to or greater than
	 * the current {ISettingsRegistry#LogLevel}
	 *
	 * @param {LogLevel} level
	 */
	isActive(level: LogLevel): boolean;
}

class SettingsRegistry implements ISettingsRegistry {
	private _settings: IGlobalLogSettings;

	constructor() {
		this._settings = {};
	}

	public get LogStrategy(): LoggingStrategy {
		return this._settings.strategy ?? this.DefaultStrategy;
	}

	public set LogStrategy(value: LoggingStrategy) {
		this._settings.strategy = value;
	}

	public get DefaultStrategy(): LoggingStrategy {
		return DiscardStrategy;
	}

	resetLogStrategy(): void {
		this._settings.strategy = this.DefaultStrategy;
	}

	public get DefaultLogLevel(): LogLevel {
		return LogLevel.WARN;
	}

	public get LogLevel(): LogLevel {
		return this._settings.level ?? this.DefaultLogLevel;
	}

	public set LogLevel(level: LogLevel) {
		this._settings.level = level;
	}

	resetLogLevel(): void {
		this._settings.level = this.DefaultLogLevel;
	}

	public isActive(level: LogLevel): boolean {
		if (typeof level !== "number" || !isFinite(level)) {
			return false;
		}
		return this.LogLevel <= level;
	}
}

export const Settings: ISettingsRegistry = new SettingsRegistry();
export default Settings;
