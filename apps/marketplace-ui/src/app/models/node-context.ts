import { PortalContext } from './portal-context';
import { GoBackContext } from 'models/luigi-go-back';

export interface EntityConfig {
  contextProperty: string;
}

export interface NodeContext extends Record<string, unknown> {
  token: string;
  accountId: string;
  userId: string;
  entityType: string;
  portalBaseUrl: string;
  portalContext: PortalContext;
  serviceProviderConfig: Record<string, string>;
  entityName: string;
  entityId: string;
  entity: unknown;
  profileUserId?: string;
  analyticsTrackerConfig: AnalyzerTrackingConfig;
  entityContext: Record<
    string,
    {
      id: string;
      displayName: string;
      description?: string;
      policies: string[];
      automaticdNamespace?: string;
      type?: string;
      extensions?: {
        dora?: {
          identifier: string;
        };
        piper?: {
          enabled: boolean;
        };
      };
    }
  >;

  goBackContext?: GoBackContext | string;
  parentNavigationContexts: string[];
  providerName?: string;
  uiConfig?: UiConfig;
  accountPath?: string;
  projectId?: string;
}

export interface AnalyzerTrackingConfig {
  siteUrl?: string;
}

export interface UiConfig {
  filters?: UiConfigFilter[];
}

export interface UiConfigFilter {
  label: string;
  providerMetadataPath: string;
}
