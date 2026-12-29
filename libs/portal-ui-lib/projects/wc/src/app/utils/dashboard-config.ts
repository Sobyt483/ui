import {
  CardConfig,
  DashboardLayout,
  DashboardSavedPayload2x,
  SectionConfig,
  toDashboardLayout,
} from '@openmfp/ngx';

export interface DashboardConfigKeyParams {
  workspacePath: string;
  entity: string | undefined;
  resourceId: string | undefined;
  userId: string | undefined;
  seed?: string;
}

export interface DashboardCatalog {
  cardCatalog: CardConfig[];
  sections: SectionConfig[];
}

export const calculateDashboardConfigKey = (
  params: DashboardConfigKeyParams,
): string =>
  `pm.workspace:${params.workspacePath}.resourceType:${params.entity}.resourceId:${params.resourceId}.user:${params.userId}` +
  (params.seed ? `.seed:${params.seed}` : '');

export const writeLayout = (
  params: DashboardConfigKeyParams,
  layout: DashboardLayout,
): void => {
  localStorage.setItem(
    calculateDashboardConfigKey(params),
    JSON.stringify(layout),
  );
};

export const readLayout = (
  params: DashboardConfigKeyParams,
  current: DashboardCatalog,
): DashboardLayout | null => {
  const raw = localStorage.getItem(calculateDashboardConfigKey(params));
  if (!raw) return null;
  const stored = JSON.parse(raw) as DashboardLayout | DashboardSavedPayload2x;
  if ('version' in stored) return stored;
  const layout = toDashboardLayout(stored, current);
  writeLayout(params, layout);
  return layout;
};
