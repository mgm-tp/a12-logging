// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

import { expect } from "chai";

import { LogLevel } from "../lib/api.js";
import { Settings } from "../lib/Settings.js";
import { MultiLoggingStrategy } from "../lib/strategy/MultiLoggingStrategy.js";

/* oxlint-disable no-unused-expressions -- chai assertions like `expect(x).to.be.true` are expressions by design */
describe("Settings", () => {
	it("has a default strategy", () => {
		expect(Settings.LogStrategy).to.be.ok;
	});

	it("has a default level", () => {
		expect(Settings.LogLevel).to.be.ok;
	});

	it("isActive is true for higher log levels and the current one", () => {
		expect(Settings.isActive(LogLevel.ERROR)).to.be.true;
		Settings.LogLevel = LogLevel.TRACE;
		expect(Settings.isActive(LogLevel.ERROR)).to.be.true;
		expect(Settings.isActive(LogLevel.INFO)).to.be.true;
		expect(Settings.isActive(LogLevel.LOG)).to.be.true;
		expect(Settings.isActive(LogLevel.WARN)).to.be.true;
	});

	it("isActive is false for lower log levels than the current one", () => {
		Settings.LogLevel = LogLevel.ERROR;
		expect(Settings.isActive(LogLevel.ERROR)).to.be.true;
		expect(Settings.isActive(LogLevel.LOG)).to.be.false;
	});

	it("resets strategy back to default", () => {
		Settings.LogStrategy = new MultiLoggingStrategy();
		Settings.resetLogStrategy();
		expect(Settings.LogStrategy).to.be.equal(Settings.DefaultStrategy);
	});

	it("resets level back to default", () => {
		Settings.LogLevel = LogLevel.ERROR;
		Settings.resetLogLevel();
		expect(Settings.LogLevel).to.be.equal(Settings.DefaultLogLevel);
	});

	after(() => {
		Settings.LogLevel = Settings.DefaultLogLevel;
		Settings.LogStrategy = Settings.DefaultStrategy;
	});
});
