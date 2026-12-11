-- PostgreSQL draft foundation. Not a complete deployment or authorization policy.
-- No public access; provision dedicated non-owner API roles and audited RLS
-- policies before any connection. The API must enforce tenant membership.
BEGIN;
CREATE TABLE organizations (
 id uuid PRIMARY KEY,
 label text NOT NULL CHECK (length(label) BETWEEN 1 AND 120)
);
CREATE TABLE organization_members (
 org_id uuid NOT NULL REFERENCES organizations(id),
 actor_id uuid NOT NULL,
 role text NOT NULL CHECK (role IN ('viewer','recorder','mechanic','admin','reviewer')),
 revoked_at timestamptz,
 PRIMARY KEY (org_id,actor_id)
);
CREATE TABLE water_points (
 org_id uuid NOT NULL REFERENCES organizations(id),
 code text NOT NULL CHECK (code ~ '^[A-Za-z0-9._-]{1,80}$' AND code !~* '^DEMO(-|$)'),
 country text NOT NULL CHECK (length(country) BETWEEN 1 AND 80),
 lat smallint CHECK(lat BETWEEN -90 AND 90),
 lon smallint CHECK(lon BETWEEN -180 AND 180),
 version bigint NOT NULL DEFAULT 1 CHECK(version>0),
 CHECK((lat IS NULL) = (lon IS NULL)),
 PRIMARY KEY(org_id,code)
);
CREATE TABLE observations (
 org_id uuid NOT NULL,
 id uuid NOT NULL,
 site_code text NOT NULL,
 actor_id uuid NOT NULL,
 observed_at timestamptz NOT NULL,
 received_at timestamptz NOT NULL DEFAULT now(),
 training boolean NOT NULL,
 model text NOT NULL CHECK(model IN ('afridev','india_mark_ii','other')),
 rule_version text NOT NULL,
 raw jsonb NOT NULL CHECK(jsonb_typeof(raw)='object'),
 screening jsonb NOT NULL CHECK(jsonb_typeof(screening)='object'),
 PRIMARY KEY(org_id,id),
 UNIQUE(org_id,id,site_code),
 FOREIGN KEY(org_id,site_code) REFERENCES water_points(org_id,code),
 FOREIGN KEY(org_id,actor_id) REFERENCES organization_members(org_id,actor_id)
);
CREATE TABLE maintenance_events (
 org_id uuid NOT NULL,
 id uuid NOT NULL,
 site_code text NOT NULL,
 actor_id uuid NOT NULL,
 evidence_id uuid,
 state text NOT NULL CHECK(state IN ('reported','assigned','completed','followup_recorded')),
 occurred_at timestamptz NOT NULL,
 received_at timestamptz NOT NULL DEFAULT now(),
 CHECK(state<>'followup_recorded' OR evidence_id IS NOT NULL),
 PRIMARY KEY(org_id,id),
 FOREIGN KEY(org_id,site_code) REFERENCES water_points(org_id,code),
 FOREIGN KEY(org_id,evidence_id,site_code) REFERENCES observations(org_id,id,site_code),
 FOREIGN KEY(org_id,actor_id) REFERENCES organization_members(org_id,actor_id)
);
CREATE TABLE audit_events (
 org_id uuid NOT NULL,
 id uuid NOT NULL,
 actor_id uuid NOT NULL,
 action text NOT NULL CHECK(length(action) BETWEEN 1 AND 80),
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(org_id,id),
 FOREIGN KEY(org_id,actor_id) REFERENCES organization_members(org_id,actor_id)
);
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE water_points ENABLE ROW LEVEL SECURITY;
ALTER TABLE observations ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations FORCE ROW LEVEL SECURITY;
ALTER TABLE organization_members FORCE ROW LEVEL SECURITY;
ALTER TABLE water_points FORCE ROW LEVEL SECURITY;
ALTER TABLE observations FORCE ROW LEVEL SECURITY;
ALTER TABLE maintenance_events FORCE ROW LEVEL SECURITY;
ALTER TABLE audit_events FORCE ROW LEVEL SECURITY;
REVOKE ALL ON organizations,organization_members,water_points,observations,maintenance_events,audit_events FROM PUBLIC;
-- No permissive policies yet: intentionally default-deny for normal roles.
-- Before deployment, implement trusted authorization context and tests.
-- The service must reject training evidence and enforce independent review rules.
COMMIT;
