export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1222" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-122-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityadvertisingprmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1222" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-08 1222: Advertising & PR Management" as const;
export const ONTOLOGY_SUMMARY = "Ontology for community-level advertising and public relations management governed by claim-substantiation and fair-dealing invariants per ISCO-08 occupation 1222." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-advertising-pr-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdvertisingCampaign": "entityId",
  "SubstantiationRecord": "entityId",
  "PublicRelationsBrief": "entityId",
  "GovernanceDecision": "entityId",
  "CommunityEngagement": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-substantiation": {
    "objectType": "SubstantiationRecord",
    "primaryKey": "entityId"
  },
  "launch-campaign": {
    "objectType": "AdvertisingCampaign",
    "primaryKey": "entityId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "open-community-engagement": {
    "objectType": "CommunityEngagement",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
