import type { BlogPost } from "../types";

import { aiAgentDevelopmentCostPost } from "./ai-agent-development-cost";
import { aiVsAiAgentsPost } from "./ai-vs-ai-agents";
import { backgroundPost } from "./background";
import { freelanceVsAgencyPost } from "./freelance-developer-vs-agency";
import { websiteCostPost } from "./how-much-does-a-website-cost";
import { mobileAppDevelopmentCostPost } from "./mobile-app-development-cost";
import { mvpDevelopmentCostPost } from "./mvp-development-cost";
import { websiteMaintenanceServicesCostPost } from "./website-maintenance-services-cost";

/**
 * Every post, in display order for equal dates. Each module holds the en and
 * fr versions of one post. Keep this module (and the posts) pure data: it is
 * imported server-side by the sitemap and the QA prompt.
 */
export const blogPosts: BlogPost[] = [
  aiVsAiAgentsPost,
  mvpDevelopmentCostPost,
  websiteCostPost,
  mobileAppDevelopmentCostPost,
  aiAgentDevelopmentCostPost,
  websiteMaintenanceServicesCostPost,
  freelanceVsAgencyPost,
  backgroundPost,
];
