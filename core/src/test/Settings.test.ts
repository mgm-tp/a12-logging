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

import { expect } from "chai";

import { Settings } from "../lib/Settings.js";
import { LogLevel } from "../lib/api.js";
import { MultiLoggingStrategy } from "../lib/strategy/MultiLoggingStrategy.js";

/* eslint-disable @typescript-eslint/no-unused-expressions */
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
