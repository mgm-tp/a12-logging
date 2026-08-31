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

import { ok, strictEqual } from "node:assert/strict";
import { after, describe, it } from "node:test";

import { Settings } from "../Settings.js";
import { MultiLoggingStrategy } from "../strategy/MultiLoggingStrategy.js";

describe("Settings", () => {
	it("has a default strategy", () => {
		ok(Settings.LogStrategy);
	});

	it("has a default level", () => {
		ok(Settings.LogLevel);
	});

	it("isActive is true for higher log levels and the current one", () => {
		strictEqual(Settings.isActive("error"), true);
		Settings.LogLevel = "trace";
		strictEqual(Settings.isActive("error"), true);
		strictEqual(Settings.isActive("info"), true);
		strictEqual(Settings.isActive("log"), true);
		strictEqual(Settings.isActive("warn"), true);
	});

	it("isActive is false for lower log levels than the current one", () => {
		Settings.LogLevel = "error";
		strictEqual(Settings.isActive("error"), true);
		strictEqual(Settings.isActive("log"), false);
	});

	it("resets strategy back to default", () => {
		Settings.LogStrategy = new MultiLoggingStrategy();
		Settings.resetLogStrategy();
		strictEqual(Settings.LogStrategy, Settings.DefaultStrategy);
	});

	it("resets level back to default", () => {
		Settings.LogLevel = "error";
		Settings.resetLogLevel();
		strictEqual(Settings.LogLevel, Settings.DefaultLogLevel);
	});

	after(() => {
		Settings.LogLevel = Settings.DefaultLogLevel;
		Settings.LogStrategy = Settings.DefaultStrategy;
	});
});
