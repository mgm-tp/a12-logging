// SPDX-License-Identifier: EUPL-1.2 OR LicenseRef-commercial
// Copyright (c) 2012-2026 mgm technology partners GmbH
// See LICENSE file for details. For commercial licensing: a12-license@mgm-tp.com

import { snapshot } from "node:test";

snapshot.setResolveSnapshotPath(fileName => {
	if (fileName === undefined) {
		throw new Error("Cannot resolve a snapshot path without a test file name");
	}

	return `${fileName.replace("lib", "src")}.snapshot`;
});

snapshot.setDefaultSnapshotSerializers([(value: unknown) => value]);
