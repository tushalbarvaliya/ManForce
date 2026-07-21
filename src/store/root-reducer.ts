import { combineSlices } from "@reduxjs/toolkit";

import sidebarSlice from "@/components/system/navbar/store/sidebar-slice";
import MockData from "@/mock/store/leave-type-slice";
import authSlice from "@/modules/auth/login/store/auth-slice";
import leaveSlice from "@/modules/leave/store/leave-slice";
import document from "@/modules/mobilization/store/mobilization-slice";
import visaDocument from "@/modules/Overseas Recruitment & Visa/Visa-Document-Verification/store/visa-document-slice";
import singlePostSlice from "@/modules/posts/single-post/store/singlePostSlice";
import postsSlice from "@/modules/posts/store/posts-slice";
import settingSlice from "@/modules/settings/store/settings-slice";
import workerSlice from "@/modules/workers/store/worker-slice";

export const rootReducer = combineSlices({
	auth: authSlice,
	sidebar: sidebarSlice,
	posts: postsSlice,
	singlePost: singlePostSlice,
	worker: workerSlice,
	leave: leaveSlice,
	settings: settingSlice,
	MockData: MockData,
	doc: document,
	visaDocument: visaDocument,
});
