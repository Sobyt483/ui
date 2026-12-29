import {
  DashboardCatalog,
  DashboardConfigKeyParams,
  calculateDashboardConfigKey,
  readLayout,
  writeLayout,
} from './dashboard-config';
import { DashboardLayout } from '@openmfp/ngx';

const params: DashboardConfigKeyParams = {
  workspacePath: 'root:orgs:myorg',
  entity: 'Account',
  resourceId: 'res-456',
  userId: 'user-123',
};

const expectedKey =
  'pm.workspace:root:orgs:myorg.resourceType:Account.resourceId:res-456.user:user-123';

describe('calculateDashboardConfigKey', () => {
  it('builds key with all parts', () => {
    expect(calculateDashboardConfigKey(params)).toBe(expectedKey);
  });

  it('builds key with undefined entity', () => {
    expect(calculateDashboardConfigKey({ ...params, entity: undefined })).toBe(
      'pm.workspace:root:orgs:myorg.resourceType:undefined.resourceId:res-456.user:user-123',
    );
  });

  it('builds key with undefined resourceId', () => {
    expect(
      calculateDashboardConfigKey({ ...params, resourceId: undefined }),
    ).toBe(
      'pm.workspace:root:orgs:myorg.resourceType:Account.resourceId:undefined.user:user-123',
    );
  });

  it('builds key with empty workspacePath', () => {
    expect(calculateDashboardConfigKey({ ...params, workspacePath: '' })).toBe(
      'pm.workspace:.resourceType:Account.resourceId:res-456.user:user-123',
    );
  });

  it('builds key with empty userId', () => {
    expect(calculateDashboardConfigKey({ ...params, userId: '' })).toBe(
      'pm.workspace:root:orgs:myorg.resourceType:Account.resourceId:res-456.user:',
    );
  });
});

const layout: DashboardLayout = {
  version: 1,
  cards: [{ id: 'favorites', x: 0, y: 0, w: 6, h: 21 }],
  removed: ['whats-new'],
  removedSections: [],
};

const current: DashboardCatalog = {
  cardCatalog: [
    {
      id: 'ras-card-0',
      component: 'mfp-visited-service-card',
      sectionId: 'ras',
      shownByDefault: true,
      addable: false,
    },
    {
      id: 'favorites',
      component: 'mfp-favorites',
      shownByDefault: true,
      addable: true,
    },
    {
      id: 'whats-new',
      component: 'mfp-whats-new',
      shownByDefault: true,
      addable: true,
    },
  ],
  sections: [
    { id: 'ras', title: 'Recently accessed services' },
    { id: 'extra', title: 'Extra' },
  ],
};

describe('writeLayout', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('stores the serialized layout under the calculated key', () => {
    writeLayout(params, layout);
    expect(localStorage.getItem(expectedKey)).toBe(JSON.stringify(layout));
  });

  it('overwrites an existing layout', () => {
    writeLayout(params, layout);
    const updated = { ...layout, removed: [] };
    writeLayout(params, updated);
    expect(localStorage.getItem(expectedKey)).toBe(JSON.stringify(updated));
  });
});

describe('readLayout', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns the stored layout when it has a version', () => {
    localStorage.setItem(expectedKey, JSON.stringify(layout));
    expect(readLayout(params, current)).toEqual(layout);
  });

  it('returns null when the key does not exist', () => {
    expect(readLayout(params, current)).toBeNull();
  });

  it('converts a payload stored by a 2.x dashboard and writes the result back', () => {
    localStorage.setItem(
      expectedKey,
      JSON.stringify({
        cards: [
          { id: 'ras-card-0', sectionId: 'ras', w: 4, h: 10 },
          { id: 'favorites', x: 0, y: 0, w: 6, h: 21, label: 'Old label' },
        ],
        sections: [{ id: 'ras', title: 'Old title' }],
      }),
    );

    const converted: DashboardLayout = {
      version: 1,
      cards: [
        { id: 'ras-card-0' },
        { id: 'favorites', x: 0, y: 0, w: 6, h: 21 },
      ],
      removed: ['whats-new'],
      removedSections: ['extra'],
    };
    expect(readLayout(params, current)).toEqual(converted);
    expect(JSON.parse(localStorage.getItem(expectedKey) ?? 'null')).toEqual(
      converted,
    );
  });
});
