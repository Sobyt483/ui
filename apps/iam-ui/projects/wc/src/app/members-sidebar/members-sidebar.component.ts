import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnInit,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { Avatar } from '@fundamental-ngx/ui5-webcomponents/avatar';
import { AvatarGroup } from '@fundamental-ngx/ui5-webcomponents/avatar-group';
import { LuigiClient } from '@luigi-project/client/luigi-element';
import {
  AvatarProviderService,
  DashboardSidebarItemComponent,
  AvatarComponent as IAMAvatarComponent,
  IamLuigiContextService,
  MemberService,
  NodeContext,
  RolesTechnicalName,
  User,
  UserConnection,
} from '@platform-mesh/iam-lib';
import { map } from 'rxjs';

@Component({
  selector: 'app-members-sidebar-component',
  imports: [
    Avatar,
    AvatarGroup,
    IAMAvatarComponent,
    DashboardSidebarItemComponent,
  ],
  templateUrl: './members-sidebar.component.html',
  styleUrl: './members-sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class MembersSidebarComponent implements OnInit {
  private iamLuigiContextService = inject(IamLuigiContextService);
  private memberService = inject(MemberService);
  private cdr = inject(ChangeDetectorRef);
  private avatarProviderService = inject(AvatarProviderService);

  rolesAllowedForEdit = [RolesTechnicalName.OWNER];
  members: User[] = [];
  loading = true;
  ctx?: NodeContext;

  @Input()
  LuigiClient!: LuigiClient;

  @Input()
  set context(context: NodeContext) {
    this.ctx = context;
    this.iamLuigiContextService.setContext(context);
  }

  ngOnInit(): void {
    this.getUsersOfEntity();
  }

  navigateToUser(userId: string): void {
    this.LuigiClient.linkManager().navigate(`/users/${userId}/overview`);
  }

  navigateToMembers(): void {
    this.LuigiClient.linkManager().fromClosestContext().navigate('members');
  }

  getUsersOfEntity(): void {
    this.memberService
      .users({
        page: { page: 1, limit: -1 },
      })
      .pipe(
        map((grantedUsers: UserConnection | undefined) =>
          grantedUsers?.users.map((u) => u.user),
        ),
      )
      .subscribe((users: User[] | undefined) => {
        this.members = users || [];
        this.loading = false;
        this.cdr.detectChanges();
      });
  }

  getInitials(user: User): string {
    const first = user.firstName?.[0]?.toUpperCase() ?? '';
    const last = user.lastName?.[0]?.toUpperCase() ?? '';
    return first + last || user.userId?.slice(0, 2).toUpperCase() || '?';
  }
}
