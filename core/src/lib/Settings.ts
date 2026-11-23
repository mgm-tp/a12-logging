// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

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
