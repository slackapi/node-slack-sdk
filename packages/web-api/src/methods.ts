import { EventEmitter } from 'eventemitter3';

// Request, followed by response, types
import type {
  AdminAnalyticsChannelsActivityArguments,
  AdminAnalyticsChannelsMetadataArguments,
  AdminAnalyticsGetFileArguments,
  AdminAnalyticsMembersActivityArguments,
  AdminAnalyticsMembersMetadataArguments,
  AdminAnalyticsMessagesActivityArguments,
  AdminAnalyticsMessagesMetadataArguments,
  AdminAnalyticsSlackbotSkillsArguments,
  AdminAnalyticsSlackbotToolsArguments,
  AdminAppsActivitiesListArguments,
  AdminAppsApproveArguments,
  AdminAppsApprovedListArguments,
  AdminAppsClearResolutionArguments,
  AdminAppsConfigLookupArguments,
  AdminAppsConfigSetArguments,
  AdminAppsMcpServersListArguments,
  AdminAppsMcpServersPermissionsListArguments,
  AdminAppsMcpServersPermissionsSetArguments,
  AdminAppsPermissionsAddArguments,
  AdminAppsPermissionsListArguments,
  AdminAppsPermissionsRemoveArguments,
  AdminAppsPermissionsSetArguments,
  AdminAppsRequestsCancelArguments,
  AdminAppsRequestsListArguments,
  AdminAppsRestrictArguments,
  AdminAppsRestrictedListArguments,
  AdminAppsUninstallArguments,
  AdminAuditAnomalyAllowGetItemArguments,
  AdminAuditAnomalyAllowUpdateItemArguments,
  AdminAuthPolicyAssignEntitiesArguments,
  AdminAuthPolicyGetEntitiesArguments,
  AdminAuthPolicyRemoveEntitiesArguments,
  AdminBarriersCreateArguments,
  AdminBarriersDeleteArguments,
  AdminBarriersListArguments,
  AdminBarriersUpdateArguments,
  AdminConversationsArchiveArguments,
  AdminConversationsBulkArchiveArguments,
  AdminConversationsBulkDeleteArguments,
  AdminConversationsBulkMoveArguments,
  AdminConversationsBulkSetExcludeFromSlackAiArguments,
  AdminConversationsBulkSetPropertiesArguments,
  AdminConversationsConvertToPrivateArguments,
  AdminConversationsConvertToPublicArguments,
  AdminConversationsCreateArguments,
  AdminConversationsCreateForObjectsArguments,
  AdminConversationsDeleteArguments,
  AdminConversationsDisconnectSharedArguments,
  AdminConversationsEKMListOriginalConnectedChannelInfoArguments,
  AdminConversationsGetConversationPrefsArguments,
  AdminConversationsGetCustomRetentionArguments,
  AdminConversationsGetTeamsArguments,
  AdminConversationsInviteArguments,
  AdminConversationsKickArguments,
  AdminConversationsLinkObjectsArguments,
  AdminConversationsLookupArguments,
  AdminConversationsRemoveCustomRetentionArguments,
  AdminConversationsRenameArguments,
  AdminConversationsRestrictAccessAddGroupArguments,
  AdminConversationsRestrictAccessListGroupsArguments,
  AdminConversationsRestrictAccessRemoveGroupArguments,
  AdminConversationsSearchArguments,
  AdminConversationsSetConversationPrefsArguments,
  AdminConversationsSetCustomRetentionArguments,
  AdminConversationsSetTeamsArguments,
  AdminConversationsUnarchiveArguments,
  AdminConversationsUnlinkObjectsArguments,
  AdminEmojiAddAliasArguments,
  AdminEmojiAddArguments,
  AdminEmojiListArguments,
  AdminEmojiRemoveArguments,
  AdminEmojiRenameArguments,
  AdminFunctionsListArguments,
  AdminFunctionsPermissionsLookupArguments,
  AdminFunctionsPermissionsSetArguments,
  AdminInviteRequestsApproveArguments,
  AdminInviteRequestsApprovedListArguments,
  AdminInviteRequestsDeniedListArguments,
  AdminInviteRequestsDenyArguments,
  AdminInviteRequestsListArguments,
  AdminRolesAddAssignmentsArguments,
  AdminRolesListAssignmentsArguments,
  AdminRolesRemoveAssignmentsArguments,
  AdminSlackbotSkillsListArguments,
  AdminSlackbotSkillsPublishArguments,
  AdminSlackbotSkillsSetAutoEnabledArguments,
  AdminSlackbotSkillsUnpublishArguments,
  AdminTeamsAdminsListArguments,
  AdminTeamsCreateArguments,
  AdminTeamsListArguments,
  AdminTeamsOwnersListArguments,
  AdminTeamsSettingsInfoArguments,
  AdminTeamsSettingsSetDefaultChannelsArguments,
  AdminTeamsSettingsSetDescriptionArguments,
  AdminTeamsSettingsSetDiscoverabilityArguments,
  AdminTeamsSettingsSetIconArguments,
  AdminTeamsSettingsSetNameArguments,
  AdminUsergroupsAddChannelsArguments,
  AdminUsergroupsAddTeamsArguments,
  AdminUsergroupsAddUsersArguments,
  AdminUsergroupsCreateArguments,
  AdminUsergroupsFetchArguments,
  AdminUsergroupsListChannelsArguments,
  AdminUsergroupsRemoveChannelsArguments,
  AdminUsergroupsRemoveTeamsArguments,
  AdminUsergroupsRemoveUsersArguments,
  AdminUsergroupsUpdateArguments,
  AdminUsergroupsUploadUsersArguments,
  AdminUsersAccessPauseArguments,
  AdminUsersAccessResumeArguments,
  AdminUsersAssignArguments,
  AdminUsersDeactivateArguments,
  AdminUsersGetExpirationArguments,
  AdminUsersInviteArguments,
  AdminUsersListArguments,
  AdminUsersRemoveArguments,
  AdminUsersSessionClearSettingsArguments,
  AdminUsersSessionGetSettingsArguments,
  AdminUsersSessionInvalidateArguments,
  AdminUsersSessionListArguments,
  AdminUsersSessionResetArguments,
  AdminUsersSessionResetBulkArguments,
  AdminUsersSessionSetSettingsArguments,
  AdminUsersSetAdminArguments,
  AdminUsersSetExpirationArguments,
  AdminUsersSetOwnerArguments,
  AdminUsersSetRegularArguments,
  AdminUsersUnsupportedVersionsExportArguments,
  AdminWorkflowsCollaboratorsAddArguments,
  AdminWorkflowsCollaboratorsRemoveArguments,
  AdminWorkflowsPermissionsLookupArguments,
  AdminWorkflowsSearchArguments,
  AdminWorkflowsTriggersTypesPermissionsLookupArguments,
  AdminWorkflowsUnpublishArguments,
  AgentsConversationsArchiveArguments,
  AgentsConversationsCreateArguments,
  AgentsConversationsGetCanvasArguments,
  AgentsConversationsListViewsArguments,
  AgentsConversationsRemoveViewArguments,
  AgentsConversationsSetCanvasContentArguments,
  AgentsConversationsSetCommandsArguments,
  AgentsConversationsSetPropertiesArguments,
  AgentsConversationsSetViewArguments,
  AgentsSessionsRenameArguments,
  AgentsSessionsSetStatusArguments,
  APITestArguments,
  AppsAuthExternalDeleteArguments,
  AppsAuthExternalGetArguments,
  AppsCollaboratorsAddArguments,
  AppsCollaboratorsListArguments,
  AppsCollaboratorsRemoveArguments,
  AppsConnectionsOpenArguments,
  AppsConnectManagerArguments,
  AppsDisconnectManagerArguments,
  AppsEventAuthorizationsListArguments,
  AppsIconSetArguments,
  AppsManagedInstallArguments,
  AppsManagedPermissionsSetArguments,
  AppsManagedTeamAccessRevokeArguments,
  AppsManifestCreateArguments,
  AppsManifestDeleteArguments,
  AppsManifestExportArguments,
  AppsManifestUpdateArguments,
  AppsManifestValidateArguments,
  AppsUninstallArguments,
  AppsUserConnectionBulkUpdateArguments,
  AppsUserConnectionRequestAuthArguments,
  AppsUserConnectionUpdateArguments,
  AssistantSearchContextArguments,
  AssistantSearchInfoArguments,
  AssistantThreadsSetStatusArguments,
  AssistantThreadsSetSuggestedPromptsArguments,
  AssistantThreadsSetTitleArguments,
  AuthRevokeArguments,
  AuthTeamsListArguments,
  AuthTestArguments,
  BlocksValidateArguments,
  BookmarksAddArguments,
  BookmarksAddFolderArguments,
  BookmarksEditArguments,
  BookmarksListArguments,
  BookmarksRemoveArguments,
  BotsInfoArguments,
  CallsAddArguments,
  CallsEndArguments,
  CallsInfoArguments,
  CallsParticipantsAddArguments,
  CallsParticipantsRemoveArguments,
  CallsUpdateArguments,
  CanvasesAccessDeleteArguments,
  CanvasesAccessSetArguments,
  CanvasesCreateArguments,
  CanvasesDeleteArguments,
  CanvasesEditArguments,
  CanvasesGetContentArguments,
  CanvasesSectionsLookupArguments,
  ChatAppendStreamArguments,
  ChatDeleteArguments,
  ChatDeleteScheduledMessageArguments,
  ChatGetPermalinkArguments,
  ChatMeMessageArguments,
  ChatPostEphemeralArguments,
  ChatPostMessageArguments,
  ChatScheduledMessagesListArguments,
  ChatScheduleMessageArguments,
  ChatStartStreamArguments,
  ChatStopStreamArguments,
  ChatUnfurlArguments,
  ChatUpdateArguments,
  ConversationsAcceptSharedInviteArguments,
  ConversationsApproveSharedInviteArguments,
  ConversationsArchiveArguments,
  ConversationsCanvasesCreateArguments,
  ConversationsCloseArguments,
  ConversationsCreateArguments,
  ConversationsDeclineSharedInviteArguments,
  ConversationsExternalInvitePermissionsSetArguments,
  ConversationsHistoryArguments,
  ConversationsInfoArguments,
  ConversationsInviteArguments,
  ConversationsInviteSharedArguments,
  ConversationsJoinArguments,
  ConversationsKickArguments,
  ConversationsLeaveArguments,
  ConversationsListArguments,
  ConversationsListConnectInvitesArguments,
  ConversationsMarkArguments,
  ConversationsMembersArguments,
  ConversationsOpenArguments,
  ConversationsRenameArguments,
  ConversationsRepliesArguments,
  ConversationsRequestSharedInviteApproveArguments,
  ConversationsRequestSharedInviteDenyArguments,
  ConversationsRequestSharedInviteListArguments,
  ConversationsSetPurposeArguments,
  ConversationsSetTopicArguments,
  ConversationsUnarchiveArguments,
  DialogOpenArguments,
  DndEndDndArguments,
  DndEndSnoozeArguments,
  DndInfoArguments,
  DndSetSnoozeArguments,
  DndTeamInfoArguments,
  EmojiListArguments,
  EntityAcknowledgeCommentActionArguments,
  EntityPresentCommentsArguments,
  EntityPresentDetailsArguments,
  FilesCommentsDeleteArguments,
  FilesCompleteUploadExternalArguments,
  FilesDeleteArguments,
  FilesGetUploadURLExternalArguments,
  FilesInfoArguments,
  FilesListArguments,
  FilesRemoteAddArguments,
  FilesRemoteInfoArguments,
  FilesRemoteListArguments,
  FilesRemoteRemoveArguments,
  FilesRemoteShareArguments,
  FilesRemoteUpdateArguments,
  FilesRevokePublicURLArguments,
  FilesSharedPublicURLArguments,
  FilesUploadV2Arguments,
  FunctionsCompleteErrorArguments,
  FunctionsCompleteSuccessArguments,
  FunctionsDistributionsPermissionsAddArguments,
  FunctionsDistributionsPermissionsListArguments,
  FunctionsDistributionsPermissionsRemoveArguments,
  FunctionsDistributionsPermissionsSetArguments,
  FunctionsWorkflowsStepsListArguments,
  FunctionsWorkflowsStepsResponsesExportArguments,
  MigrationExchangeArguments,
  OAuthAccessArguments,
  OAuthV2AccessArguments,
  OAuthV2BeginShortTokenRotationArguments,
  OAuthV2CompleteShortTokenRotationArguments,
  OAuthV2ExchangeArguments,
  OAuthV2UserAccessArguments,
  OpenIDConnectTokenArguments,
  OpenIDConnectUserInfoArguments,
  PinsAddArguments,
  PinsListArguments,
  PinsRemoveArguments,
  ReactionsAddArguments,
  ReactionsGetArguments,
  ReactionsListArguments,
  ReactionsRemoveArguments,
  RemindersAddArguments,
  RemindersCompleteArguments,
  RemindersDeleteArguments,
  RemindersInfoArguments,
  RemindersListArguments,
  RTMConnectArguments,
  SearchAllArguments,
  SearchFilesArguments,
  SearchMessagesArguments,
  SlackbotFeedbackListArguments,
  SlackbotSkillSetsCreateArguments,
  SlackbotSkillSetsDeleteArguments,
  SlackbotSkillSetsInfoArguments,
  SlackbotSkillSetsItemsAddArguments,
  SlackbotSkillSetsItemsRemoveArguments,
  SlackbotSkillSetsLibraryAddArguments,
  SlackbotSkillSetsLibraryRemoveArguments,
  SlackbotSkillSetsListArguments,
  SlackbotSkillSetsUpdateArguments,
  SlackbotSkillsCreateArguments,
  SlackbotSkillsDeleteArguments,
  SlackbotSkillsInfoArguments,
  SlackbotSkillsLibraryAddArguments,
  SlackbotSkillsLibraryRemoveArguments,
  SlackbotSkillsListArguments,
  SlackbotSkillsUpdateArguments,
  SlackbotTracesListArguments,
  SlackListsAccessDeleteArguments,
  SlackListsAccessSetArguments,
  SlackListsCreateArguments,
  SlackListsDownloadGetArguments,
  SlackListsDownloadStartArguments,
  SlackListsItemsCreateArguments,
  SlackListsItemsDeleteArguments,
  SlackListsItemsDeleteMultipleArguments,
  SlackListsItemsInfoArguments,
  SlackListsItemsListArguments,
  SlackListsItemsUpdateArguments,
  SlackListsUpdateArguments,
  StarsAddRemoveArguments,
  StarsListArguments,
  TeamAccessLogsArguments,
  TeamBillableInfoArguments,
  TeamBillingInfoArguments,
  TeamExternalTeamsDisconnectArguments,
  TeamExternalTeamsListArguments,
  TeamInfoArguments,
  TeamIntegrationLogsArguments,
  TeamPreferencesListArguments,
  TeamProfileGetArguments,
  TodosCreateArguments,
  TodosListArguments,
  TodosUpdateArguments,
  ToolingTokensRotateArguments,
  UsergroupsCreateArguments,
  UsergroupsDisableArguments,
  UsergroupsEnableArguments,
  UsergroupsListArguments,
  UsergroupsUpdateArguments,
  UsergroupsUsersListArguments,
  UsergroupsUsersUpdateArguments,
  UsersConversationsArguments,
  UsersDeletePhotoArguments,
  UsersDiscoverableContactsLookupArguments,
  UsersGetPresenceArguments,
  UsersIdentityArguments,
  UsersInfoArguments,
  UsersListArguments,
  UsersLookupByEmailArguments,
  UsersProfileGetArguments,
  UsersProfileSetArguments,
  UsersSetPhotoArguments,
  UsersSetPresenceArguments,
  ViewsOpenArguments,
  ViewsPublishArguments,
  ViewsPushArguments,
  ViewsUpdateArguments,
  WorkflowsFeaturedAddArguments,
  WorkflowsFeaturedListArguments,
  WorkflowsFeaturedRemoveArguments,
  WorkflowsFeaturedSetArguments,
  WorkflowsTriggersPermissionsAddArguments,
  WorkflowsTriggersPermissionsListArguments,
  WorkflowsTriggersPermissionsRemoveArguments,
  WorkflowsTriggersPermissionsSetArguments,
} from './types/request/index';
import type {
  AdminAnalyticsChannelsActivityResponse,
  AdminAnalyticsChannelsMetadataResponse,
  AdminAnalyticsGetFileResponse,
  AdminAnalyticsMembersActivityResponse,
  AdminAnalyticsMembersMetadataResponse,
  AdminAnalyticsMessagesActivityResponse,
  AdminAnalyticsMessagesMetadataResponse,
  AdminAnalyticsSlackbotSkillsResponse,
  AdminAnalyticsSlackbotToolsResponse,
  AdminAppsActivitiesListResponse,
  AdminAppsApprovedListResponse,
  AdminAppsApproveResponse,
  AdminAppsClearResolutionResponse,
  AdminAppsConfigLookupResponse,
  AdminAppsConfigSetResponse,
  AdminAppsMcpServersListResponse,
  AdminAppsMcpServersPermissionsListResponse,
  AdminAppsMcpServersPermissionsSetResponse,
  AdminAppsPermissionsAddResponse,
  AdminAppsPermissionsListResponse,
  AdminAppsPermissionsRemoveResponse,
  AdminAppsPermissionsSetResponse,
  AdminAppsRequestsCancelResponse,
  AdminAppsRequestsListResponse,
  AdminAppsRestrictedListResponse,
  AdminAppsRestrictResponse,
  AdminAppsUninstallResponse,
  AdminAuditAnomalyAllowGetItemResponse,
  AdminAuditAnomalyAllowUpdateItemResponse,
  AdminAuthPolicyAssignEntitiesResponse,
  AdminAuthPolicyGetEntitiesResponse,
  AdminAuthPolicyRemoveEntitiesResponse,
  AdminBarriersCreateResponse,
  AdminBarriersDeleteResponse,
  AdminBarriersListResponse,
  AdminBarriersUpdateResponse,
  AdminConversationsArchiveResponse,
  AdminConversationsBulkArchiveResponse,
  AdminConversationsBulkDeleteResponse,
  AdminConversationsBulkMoveResponse,
  AdminConversationsBulkSetExcludeFromSlackAiResponse,
  AdminConversationsBulkSetPropertiesResponse,
  AdminConversationsConvertToPrivateResponse,
  AdminConversationsConvertToPublicResponse,
  AdminConversationsCreateForObjectsResponse,
  AdminConversationsCreateResponse,
  AdminConversationsDeleteResponse,
  AdminConversationsDisconnectSharedResponse,
  AdminConversationsEkmListOriginalConnectedChannelInfoResponse,
  AdminConversationsGetConversationPrefsResponse,
  AdminConversationsGetCustomRetentionResponse,
  AdminConversationsGetTeamsResponse,
  AdminConversationsInviteResponse,
  AdminConversationsKickResponse,
  AdminConversationsLinkObjectsResponse,
  AdminConversationsLookupResponse,
  AdminConversationsRemoveCustomRetentionResponse,
  AdminConversationsRenameResponse,
  AdminConversationsRestrictAccessAddGroupResponse,
  AdminConversationsRestrictAccessListGroupsResponse,
  AdminConversationsRestrictAccessRemoveGroupResponse,
  AdminConversationsSearchResponse,
  AdminConversationsSetConversationPrefsResponse,
  AdminConversationsSetCustomRetentionResponse,
  AdminConversationsSetTeamsResponse,
  AdminConversationsUnarchiveResponse,
  AdminConversationsUnlinkObjectsResponse,
  AdminEmojiAddAliasResponse,
  AdminEmojiAddResponse,
  AdminEmojiListResponse,
  AdminEmojiRemoveResponse,
  AdminEmojiRenameResponse,
  AdminFunctionsListResponse,
  AdminFunctionsPermissionsLookupResponse,
  AdminFunctionsPermissionsSetResponse,
  AdminInviteRequestsApprovedListResponse,
  AdminInviteRequestsApproveResponse,
  AdminInviteRequestsDeniedListResponse,
  AdminInviteRequestsDenyResponse,
  AdminInviteRequestsListResponse,
  AdminRolesAddAssignmentsResponse,
  AdminRolesListAssignmentsResponse,
  AdminRolesRemoveAssignmentsResponse,
  AdminSlackbotSkillsListResponse,
  AdminSlackbotSkillsPublishResponse,
  AdminSlackbotSkillsSetAutoEnabledResponse,
  AdminSlackbotSkillsUnpublishResponse,
  AdminTeamsAdminsListResponse,
  AdminTeamsCreateResponse,
  AdminTeamsListResponse,
  AdminTeamsOwnersListResponse,
  AdminTeamsSettingsInfoResponse,
  AdminTeamsSettingsSetDefaultChannelsResponse,
  AdminTeamsSettingsSetDescriptionResponse,
  AdminTeamsSettingsSetDiscoverabilityResponse,
  AdminTeamsSettingsSetIconResponse,
  AdminTeamsSettingsSetNameResponse,
  AdminUsergroupsAddChannelsResponse,
  AdminUsergroupsAddTeamsResponse,
  AdminUsergroupsAddUsersResponse,
  AdminUsergroupsCreateResponse,
  AdminUsergroupsFetchResponse,
  AdminUsergroupsListChannelsResponse,
  AdminUsergroupsRemoveChannelsResponse,
  AdminUsergroupsRemoveTeamsResponse,
  AdminUsergroupsRemoveUsersResponse,
  AdminUsergroupsUpdateResponse,
  AdminUsergroupsUploadUsersResponse,
  AdminUsersAccessPauseResponse,
  AdminUsersAccessResumeResponse,
  AdminUsersAssignResponse,
  AdminUsersDeactivateResponse,
  AdminUsersGetExpirationResponse,
  AdminUsersInviteResponse,
  AdminUsersListResponse,
  AdminUsersRemoveResponse,
  AdminUsersSessionClearSettingsResponse,
  AdminUsersSessionGetSettingsResponse,
  AdminUsersSessionInvalidateResponse,
  AdminUsersSessionListResponse,
  AdminUsersSessionResetBulkResponse,
  AdminUsersSessionResetResponse,
  AdminUsersSessionSetSettingsResponse,
  AdminUsersSetAdminResponse,
  AdminUsersSetExpirationResponse,
  AdminUsersSetOwnerResponse,
  AdminUsersSetRegularResponse,
  AdminUsersUnsupportedVersionsExportResponse,
  AdminWorkflowsCollaboratorsAddResponse,
  AdminWorkflowsCollaboratorsRemoveResponse,
  AdminWorkflowsPermissionsLookupResponse,
  AdminWorkflowsSearchResponse,
  AdminWorkflowsTriggersTypesPermissionsLookupResponse,
  AdminWorkflowsUnpublishResponse,
  AgentsConversationsArchiveResponse,
  AgentsConversationsCreateResponse,
  AgentsConversationsGetCanvasResponse,
  AgentsConversationsListViewsResponse,
  AgentsConversationsRemoveViewResponse,
  AgentsConversationsSetCanvasContentResponse,
  AgentsConversationsSetCommandsResponse,
  AgentsConversationsSetPropertiesResponse,
  AgentsConversationsSetViewResponse,
  AgentsSessionsRenameResponse,
  AgentsSessionsSetStatusResponse,
  ApiTestResponse,
  AppsAuthExternalDeleteResponse,
  AppsAuthExternalGetResponse,
  AppsCollaboratorsAddResponse,
  AppsCollaboratorsListResponse,
  AppsCollaboratorsRemoveResponse,
  AppsConnectionsOpenResponse,
  AppsConnectManagerResponse,
  AppsDisconnectManagerResponse,
  AppsEventAuthorizationsListResponse,
  AppsIconSetResponse,
  AppsManagedInstallResponse,
  AppsManagedPermissionsSetResponse,
  AppsManagedTeamAccessRevokeResponse,
  AppsManifestCreateResponse,
  AppsManifestDeleteResponse,
  AppsManifestExportResponse,
  AppsManifestUpdateResponse,
  AppsManifestValidateResponse,
  AppsUninstallResponse,
  AppsUserConnectionBulkUpdateResponse,
  AppsUserConnectionRequestAuthResponse,
  AppsUserConnectionUpdateResponse,
  AssistantSearchContextResponse,
  AssistantSearchInfoResponse,
  AssistantThreadsSetStatusResponse,
  AssistantThreadsSetSuggestedPromptsResponse,
  AssistantThreadsSetTitleResponse,
  AuthRevokeResponse,
  AuthTeamsListResponse,
  AuthTestResponse,
  BlocksValidateResponse,
  BookmarksAddResponse,
  BookmarksEditResponse,
  BookmarksListResponse,
  BookmarksRemoveResponse,
  BotsInfoResponse,
  CallsAddResponse,
  CallsEndResponse,
  CallsInfoResponse,
  CallsParticipantsAddResponse,
  CallsParticipantsRemoveResponse,
  CallsUpdateResponse,
  CanvasesAccessDeleteResponse,
  CanvasesAccessSetResponse,
  CanvasesCreateResponse,
  CanvasesDeleteResponse,
  CanvasesEditResponse,
  CanvasesGetContentResponse,
  CanvasesSectionsLookupResponse,
  ChatAppendStreamResponse,
  ChatDeleteResponse,
  ChatDeleteScheduledMessageResponse,
  ChatGetPermalinkResponse,
  ChatMeMessageResponse,
  ChatPostEphemeralResponse,
  ChatPostMessageResponse,
  ChatScheduledMessagesListResponse,
  ChatScheduleMessageResponse,
  ChatStartStreamResponse,
  ChatStopStreamResponse,
  ChatUnfurlResponse,
  ChatUpdateResponse,
  ConversationsAcceptSharedInviteResponse,
  ConversationsApproveSharedInviteResponse,
  ConversationsArchiveResponse,
  ConversationsCanvasesCreateResponse,
  ConversationsCloseResponse,
  ConversationsCreateResponse,
  ConversationsDeclineSharedInviteResponse,
  ConversationsExternalInvitePermissionsSetResponse,
  ConversationsHistoryResponse,
  ConversationsInfoResponse,
  ConversationsInviteResponse,
  ConversationsInviteSharedResponse,
  ConversationsJoinResponse,
  ConversationsKickResponse,
  ConversationsLeaveResponse,
  ConversationsListConnectInvitesResponse,
  ConversationsListResponse,
  ConversationsMarkResponse,
  ConversationsMembersResponse,
  ConversationsOpenResponse,
  ConversationsRenameResponse,
  ConversationsRepliesResponse,
  ConversationsRequestSharedInviteApproveResponse,
  ConversationsRequestSharedInviteDenyResponse,
  ConversationsRequestSharedInviteListResponse,
  ConversationsSetPurposeResponse,
  ConversationsSetTopicResponse,
  ConversationsUnarchiveResponse,
  DialogOpenResponse,
  DndEndDndResponse,
  DndEndSnoozeResponse,
  DndInfoResponse,
  DndSetSnoozeResponse,
  DndTeamInfoResponse,
  EmojiListResponse,
  EntityAcknowledgeCommentActionResponse,
  EntityPresentCommentsResponse,
  EntityPresentDetailsResponse,
  FilesCommentsDeleteResponse,
  FilesCompleteUploadExternalResponse,
  FilesDeleteResponse,
  FilesGetUploadURLExternalResponse,
  FilesInfoResponse,
  FilesListResponse,
  FilesRemoteAddResponse,
  FilesRemoteInfoResponse,
  FilesRemoteListResponse,
  FilesRemoteRemoveResponse,
  FilesRemoteShareResponse,
  FilesRemoteUpdateResponse,
  FilesRevokePublicURLResponse,
  FilesSharedPublicURLResponse,
  FunctionsCompleteErrorResponse,
  FunctionsCompleteSuccessResponse,
  FunctionsDistributionsPermissionsAddResponse,
  FunctionsDistributionsPermissionsListResponse,
  FunctionsDistributionsPermissionsRemoveResponse,
  FunctionsDistributionsPermissionsSetResponse,
  FunctionsWorkflowsStepsListResponse,
  FunctionsWorkflowsStepsResponsesExportResponse,
  MigrationExchangeResponse,
  OauthAccessResponse,
  OauthV2AccessResponse,
  OauthV2BeginShortTokenRotationResponse,
  OauthV2CompleteShortTokenRotationResponse,
  OauthV2ExchangeResponse,
  OauthV2UserAccessResponse,
  OpenIDConnectTokenResponse,
  OpenIDConnectUserInfoResponse,
  PinsAddResponse,
  PinsListResponse,
  PinsRemoveResponse,
  ReactionsAddResponse,
  ReactionsGetResponse,
  ReactionsListResponse,
  ReactionsRemoveResponse,
  RemindersAddResponse,
  RemindersCompleteResponse,
  RemindersDeleteResponse,
  RemindersInfoResponse,
  RemindersListResponse,
  RtmConnectResponse,
  SearchAllResponse,
  SearchFilesResponse,
  SearchMessagesResponse,
  SlackbotFeedbackListResponse,
  SlackbotSkillSetsCreateResponse,
  SlackbotSkillSetsDeleteResponse,
  SlackbotSkillSetsInfoResponse,
  SlackbotSkillSetsItemsAddResponse,
  SlackbotSkillSetsItemsRemoveResponse,
  SlackbotSkillSetsLibraryAddResponse,
  SlackbotSkillSetsLibraryRemoveResponse,
  SlackbotSkillSetsListResponse,
  SlackbotSkillSetsUpdateResponse,
  SlackbotSkillsCreateResponse,
  SlackbotSkillsDeleteResponse,
  SlackbotSkillsInfoResponse,
  SlackbotSkillsLibraryAddResponse,
  SlackbotSkillsLibraryRemoveResponse,
  SlackbotSkillsListResponse,
  SlackbotSkillsUpdateResponse,
  SlackbotTracesListResponse,
  SlackListsAccessDeleteResponse,
  SlackListsAccessSetResponse,
  SlackListsCreateResponse,
  SlackListsDownloadGetResponse,
  SlackListsDownloadStartResponse,
  SlackListsItemsCreateResponse,
  SlackListsItemsDeleteMultipleResponse,
  SlackListsItemsDeleteResponse,
  SlackListsItemsInfoResponse,
  SlackListsItemsListResponse,
  SlackListsItemsUpdateResponse,
  SlackListsUpdateResponse,
  StarsAddResponse,
  StarsListResponse,
  StarsRemoveResponse,
  TeamAccessLogsResponse,
  TeamBillableInfoResponse,
  TeamBillingInfoResponse,
  TeamExternalTeamsDisconnectResponse,
  TeamExternalTeamsListResponse,
  TeamInfoResponse,
  TeamIntegrationLogsResponse,
  TeamPreferencesListResponse,
  TeamProfileGetResponse,
  TodosCreateResponse,
  TodosListResponse,
  TodosUpdateResponse,
  ToolingTokensRotateResponse,
  UsergroupsCreateResponse,
  UsergroupsDisableResponse,
  UsergroupsEnableResponse,
  UsergroupsListResponse,
  UsergroupsUpdateResponse,
  UsergroupsUsersListResponse,
  UsergroupsUsersUpdateResponse,
  UsersConversationsResponse,
  UsersDeletePhotoResponse,
  UsersDiscoverableContactsLookupResponse,
  UsersGetPresenceResponse,
  UsersIdentityResponse,
  UsersInfoResponse,
  UsersListResponse,
  UsersLookupByEmailResponse,
  UsersProfileGetResponse,
  UsersProfileSetResponse,
  UsersSetPhotoResponse,
  UsersSetPresenceResponse,
  ViewsOpenResponse,
  ViewsPublishResponse,
  ViewsPushResponse,
  ViewsUpdateResponse,
  WorkflowsFeaturedAddResponse,
  WorkflowsFeaturedListResponse,
  WorkflowsFeaturedRemoveResponse,
  WorkflowsFeaturedSetResponse,
  WorkflowsTriggersPermissionsAddResponse,
  WorkflowsTriggersPermissionsListResponse,
  WorkflowsTriggersPermissionsRemoveResponse,
  WorkflowsTriggersPermissionsSetResponse,
} from './types/response/index';

import { type WebAPICallResult, WebClient, type WebClientEvent } from './WebClient';

/**
 * Generic method definition
 */
type MethodWithRequiredArgument<MethodArguments, MethodResult extends WebAPICallResult = WebAPICallResult> = (
  options: MethodArguments,
) => Promise<MethodResult>;
type MethodWithOptionalArgument<MethodArguments, MethodResult extends WebAPICallResult = WebAPICallResult> = (
  options?: MethodArguments,
) => Promise<MethodResult>;

export default MethodWithOptionalArgument;

/**
 * Binds a certain `method` and its (required) arguments and result types to the `apiCall` method in `WebClient`.
 */
function bindApiCall<Arguments, Result extends WebAPICallResult>(
  self: Methods,
  method: string,
): MethodWithRequiredArgument<Arguments, Result> {
  const apiMethod = self.apiCall.bind(self, method);
  return apiMethod as MethodWithRequiredArgument<Arguments, Result>;
}

/**
 * Binds a certain `method` and its (required) arguments and result types to the `apiCall` method in `WebClient`.
 */
function bindApiCallWithOptionalArgument<Arguments, Result extends WebAPICallResult>(
  self: Methods,
  method: string,
): MethodWithOptionalArgument<Arguments, Result> {
  const apiMethod = self.apiCall.bind(self, method);
  return apiMethod as MethodWithOptionalArgument<Arguments, Result>;
}

function bindFilesUploadV2<Arguments, Result extends WebAPICallResult>(
  self: Methods,
): MethodWithRequiredArgument<Arguments, Result> {
  return self.filesUploadV2.bind(self) as unknown as MethodWithRequiredArgument<Arguments, Result>;
}

/**
 * A class that defines all Web API methods, their arguments type, their response type, and binds those methods to the
 * `apiCall` class method.
 */
export abstract class Methods extends EventEmitter<WebClientEvent> {
  protected constructor() {
    super();

    // Check that the class being created extends from `WebClient` rather than this class
    if (new.target !== WebClient && !(new.target.prototype instanceof WebClient)) {
      throw new Error('Attempt to inherit from WebClient methods without inheriting from WebClient');
    }
  }

  public abstract apiCall(method: string, options?: Record<string, unknown>): Promise<WebAPICallResult>;
  public abstract filesUploadV2(options: FilesUploadV2Arguments): Promise<WebAPICallResult>;

  public readonly admin = {
    analytics: {
      channels: {
        /**
         * @description Retrieves activity metrics for each channel of an organization or workspace for one day. Returns
         * the same metrics as the channel analytics dashboard, sorted by channel ID.
         * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.channels.activity `admin.analytics.channels.activity` API reference}.
         */
        activity: bindApiCallWithOptionalArgument<
          AdminAnalyticsChannelsActivityArguments,
          AdminAnalyticsChannelsActivityResponse
        >(this, 'admin.analytics.channels.activity'),
        /**
         * @description Retrieves metadata for each channel of an organization or workspace: name, topic, purpose,
         * sharing, and member counts as of the latest day with analytics data. Sorted by channel ID, with optional
         * search by name.
         * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.channels.metadata `admin.analytics.channels.metadata` API reference}.
         */
        metadata: bindApiCallWithOptionalArgument<
          AdminAnalyticsChannelsMetadataArguments,
          AdminAnalyticsChannelsMetadataResponse
        >(this, 'admin.analytics.channels.metadata'),
      },
      /**
       * @description Retrieve analytics data for a given date, presented as a compressed JSON file.
       * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.getFile `admin.analytics.getFile` API reference}.
       */
      getFile: bindApiCall<AdminAnalyticsGetFileArguments, AdminAnalyticsGetFileResponse>(
        this,
        'admin.analytics.getFile',
      ),
      members: {
        /**
         * @description Retrieves activity metrics for each member of an organization or workspace for one day.
         * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.members.activity `admin.analytics.members.activity` API reference}.
         */
        activity: bindApiCallWithOptionalArgument<
          AdminAnalyticsMembersActivityArguments,
          AdminAnalyticsMembersActivityResponse
        >(this, 'admin.analytics.members.activity'),
        /**
         * @description Retrieves profile metadata for each member of an organization or workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.members.metadata `admin.analytics.members.metadata` API reference}.
         */
        metadata: bindApiCallWithOptionalArgument<
          AdminAnalyticsMembersMetadataArguments,
          AdminAnalyticsMembersMetadataResponse
        >(this, 'admin.analytics.members.metadata'),
      },
      messages: {
        /**
         * @description Retrieves activity metrics for messages from a given channel, created between oldest_ts and
         * latest_ts
         * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.messages.activity `admin.analytics.messages.activity` API reference}.
         */
        activity: bindApiCall<AdminAnalyticsMessagesActivityArguments, AdminAnalyticsMessagesActivityResponse>(
          this,
          'admin.analytics.messages.activity',
        ),
        /**
         * @description Retrieves metadata for a list of messages from a given channel.
         * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.messages.metadata `admin.analytics.messages.metadata` API reference}.
         */
        metadata: bindApiCall<AdminAnalyticsMessagesMetadataArguments, AdminAnalyticsMessagesMetadataResponse>(
          this,
          'admin.analytics.messages.metadata',
        ),
      },
      slackbot: {
        /**
         * @description Retrieve per-user Slackbot skill usage for an Enterprise organization on a single date, returned
         * as paginated JSON.
         * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.slackbot.skills `admin.analytics.slackbot.skills` API reference}.
         */
        skills: bindApiCallWithOptionalArgument<
          AdminAnalyticsSlackbotSkillsArguments,
          AdminAnalyticsSlackbotSkillsResponse
        >(this, 'admin.analytics.slackbot.skills'),
        /**
         * @description Retrieve per-user Slackbot tool usage for an Enterprise organization on a single date, returned
         * as paginated JSON.
         * @see {@link https://docs.slack.dev/reference/methods/admin.analytics.slackbot.tools `admin.analytics.slackbot.tools` API reference}.
         */
        tools: bindApiCallWithOptionalArgument<
          AdminAnalyticsSlackbotToolsArguments,
          AdminAnalyticsSlackbotToolsResponse
        >(this, 'admin.analytics.slackbot.tools'),
      },
    },
    apps: {
      activities: {
        /**
         * @description Get logs for a specified team/org.
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.activities.list `admin.apps.activities.list` API reference}.
         */
        list: bindApiCallWithOptionalArgument<AdminAppsActivitiesListArguments, AdminAppsActivitiesListResponse>(
          this,
          'admin.apps.activities.list',
        ),
      },
      /**
       * @description Approve an app for installation on a workspace.
       * @see {@link https://docs.slack.dev/reference/methods/admin.apps.approve `admin.apps.approve` API reference}.
       */
      approve: bindApiCall<AdminAppsApproveArguments, AdminAppsApproveResponse>(this, 'admin.apps.approve'),
      approved: {
        /**
         * @description List approved apps for an org or workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.approved.list `admin.apps.approved.list` API reference}.
         */
        list: bindApiCall<AdminAppsApprovedListArguments, AdminAppsApprovedListResponse>(
          this,
          'admin.apps.approved.list',
        ),
      },
      /**
       * @description Clear an app resolution.
       * @see {@link https://docs.slack.dev/reference/methods/admin.apps.clearResolution `admin.apps.clearResolution` API reference}.
       */
      clearResolution: bindApiCall<AdminAppsClearResolutionArguments, AdminAppsClearResolutionResponse>(
        this,
        'admin.apps.clearResolution',
      ),
      config: {
        /**
         * @description Look up the app config for connectors by their IDs.
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.config.lookup `admin.apps.config.lookup` API reference}.
         */
        lookup: bindApiCall<AdminAppsConfigLookupArguments, AdminAppsConfigLookupResponse>(
          this,
          'admin.apps.config.lookup',
        ),
        /**
         * @description Set the app config for a connector.
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.config.set `admin.apps.config.set` API reference}.
         */
        set: bindApiCall<AdminAppsConfigSetArguments, AdminAppsConfigSetResponse>(this, 'admin.apps.config.set'),
      },
      mcp: {
        servers: {
          /**
           * @description List third-party app MCP servers approved for an organization.
           * @see {@link https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.list `admin.apps.mcp.servers.list` API reference}.
           */
          list: bindApiCallWithOptionalArgument<AdminAppsMcpServersListArguments, AdminAppsMcpServersListResponse>(
            this,
            'admin.apps.mcp.servers.list',
          ),
          permissions: {
            /**
             * @description List MCP servers for an app with their access control permissions.
             * @see {@link https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.permissions.list `admin.apps.mcp.servers.permissions.list` API reference}.
             */
            list: bindApiCall<AdminAppsMcpServersPermissionsListArguments, AdminAppsMcpServersPermissionsListResponse>(
              this,
              'admin.apps.mcp.servers.permissions.list',
            ),
            /**
             * @description Set the access control permission for who can use an MCP server.
             * @see {@link https://docs.slack.dev/reference/methods/admin.apps.mcp.servers.permissions.set `admin.apps.mcp.servers.permissions.set` API reference}.
             */
            set: bindApiCall<AdminAppsMcpServersPermissionsSetArguments, AdminAppsMcpServersPermissionsSetResponse>(
              this,
              'admin.apps.mcp.servers.permissions.set',
            ),
          },
        },
      },
      permissions: {
        /**
         * @description Grant permission for entities to access an app that has its permission type set to
         * named_entities
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.permissions.add `admin.apps.permissions.add` API reference}.
         */
        add: bindApiCall<AdminAppsPermissionsAddArguments, AdminAppsPermissionsAddResponse>(
          this,
          'admin.apps.permissions.add',
        ),
        /**
         * @description Returns the permission type of an app and if applicable, includes the entities that have been
         * granted access
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.permissions.list `admin.apps.permissions.list` API reference}.
         */
        list: bindApiCall<AdminAppsPermissionsListArguments, AdminAppsPermissionsListResponse>(
          this,
          'admin.apps.permissions.list',
        ),
        /**
         * @description Revoke an entity's access to an app that has its permission type set to named_entities
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.permissions.remove `admin.apps.permissions.remove` API reference}.
         */
        remove: bindApiCall<AdminAppsPermissionsRemoveArguments, AdminAppsPermissionsRemoveResponse>(
          this,
          'admin.apps.permissions.remove',
        ),
        /**
         * @description Set the permission type for who can access an app
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.permissions.set `admin.apps.permissions.set` API reference}.
         */
        set: bindApiCall<AdminAppsPermissionsSetArguments, AdminAppsPermissionsSetResponse>(
          this,
          'admin.apps.permissions.set',
        ),
      },
      requests: {
        /**
         * @description Cancel app request for team.
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.requests.cancel `admin.apps.requests.cancel` API reference}.
         */
        cancel: bindApiCall<AdminAppsRequestsCancelArguments, AdminAppsRequestsCancelResponse>(
          this,
          'admin.apps.requests.cancel',
        ),
        /**
         * @description List app requests for a team/workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.requests.list `admin.apps.requests.list` API reference}.
         */
        list: bindApiCall<AdminAppsRequestsListArguments, AdminAppsRequestsListResponse>(
          this,
          'admin.apps.requests.list',
        ),
      },
      /**
       * @description Restrict an app for installation on a workspace.
       * @see {@link https://docs.slack.dev/reference/methods/admin.apps.restrict `admin.apps.restrict` API reference}.
       */
      restrict: bindApiCall<AdminAppsRestrictArguments, AdminAppsRestrictResponse>(this, 'admin.apps.restrict'),
      restricted: {
        /**
         * @description List restricted apps for an org or workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.apps.restricted.list `admin.apps.restricted.list` API reference}.
         */
        list: bindApiCall<AdminAppsRestrictedListArguments, AdminAppsRestrictedListResponse>(
          this,
          'admin.apps.restricted.list',
        ),
      },
      /**
       * @description Uninstall an app from one or many workspaces, or an entire enterprise organization.
       * @see {@link https://docs.slack.dev/reference/methods/admin.apps.uninstall `admin.apps.uninstall` API reference}.
       */
      uninstall: bindApiCall<AdminAppsUninstallArguments, AdminAppsUninstallResponse>(this, 'admin.apps.uninstall'),
    },
    audit: {
      anomaly: {
        allow: {
          /**
           * @description API to allow Enterprise org admins to read the allow list of IP blocks and ASNs from the enterprise configuration.
           * @see {@link https://docs.slack.dev/reference/methods/admin.audit.anomaly.allow.getItem `admin.audit.anomaly.allow.getItem` API reference}.
           */
          getItem: bindApiCallWithOptionalArgument<
            AdminAuditAnomalyAllowGetItemArguments,
            AdminAuditAnomalyAllowGetItemResponse
          >(this, 'admin.audit.anomaly.allow.getItem'),
          /**
           * @description API to allow Enterprise org admins to write/overwrite the allow list of IP blocks and ASNs from the enterprise configuration.
           * @see {@link https://docs.slack.dev/reference/methods/admin.audit.anomaly.allow.updateItem `admin.audit.anomaly.allow.updateItem` API reference}.
           */
          updateItem: bindApiCallWithOptionalArgument<
            AdminAuditAnomalyAllowUpdateItemArguments,
            AdminAuditAnomalyAllowUpdateItemResponse
          >(this, 'admin.audit.anomaly.allow.updateItem'),
        },
      },
    },
    auth: {
      policy: {
        /**
         * @description Assign entities to a particular authentication policy.
         * @see {@link https://docs.slack.dev/reference/methods/admin.auth.policy.assignEntities `admin.auth.policy.assignEntities` API reference}.
         */
        assignEntities: bindApiCall<AdminAuthPolicyAssignEntitiesArguments, AdminAuthPolicyAssignEntitiesResponse>(
          this,
          'admin.auth.policy.assignEntities',
        ),
        /**
         * @description Fetch all the entities assigned to a particular authentication policy by name.
         * @see {@link https://docs.slack.dev/reference/methods/admin.auth.policy.getEntities `admin.auth.policy.getEntities` API reference}.
         */
        getEntities: bindApiCall<AdminAuthPolicyGetEntitiesArguments, AdminAuthPolicyGetEntitiesResponse>(
          this,
          'admin.auth.policy.getEntities',
        ),
        /**
         * @description Remove specified entities from a specified authentication policy.
         * @see {@link https://docs.slack.dev/reference/methods/admin.auth.policy.removeEntities `admin.auth.policy.removeEntities` API reference}.
         */
        removeEntities: bindApiCall<AdminAuthPolicyRemoveEntitiesArguments, AdminAuthPolicyRemoveEntitiesResponse>(
          this,
          'admin.auth.policy.removeEntities',
        ),
      },
    },
    barriers: {
      /**
       * @description Create an Information Barrier.
       * @see {@link https://docs.slack.dev/reference/methods/admin.barriers.create `admin.barriers.create` API reference}.
       */
      create: bindApiCall<AdminBarriersCreateArguments, AdminBarriersCreateResponse>(this, 'admin.barriers.create'),
      /**
       * @description Delete an existing Information Barrier.
       * @see {@link https://docs.slack.dev/reference/methods/admin.barriers.delete `admin.barriers.delete` API reference}.
       */
      delete: bindApiCall<AdminBarriersDeleteArguments, AdminBarriersDeleteResponse>(this, 'admin.barriers.delete'),
      /**
       * @description Get all Information Barriers for your organization.
       * @see {@link https://docs.slack.dev/reference/methods/admin.barriers.list `admin.barriers.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<AdminBarriersListArguments, AdminBarriersListResponse>(
        this,
        'admin.barriers.list',
      ),
      /**
       * @description Update an existing Information Barrier.
       * @see {@link https://docs.slack.dev/reference/methods/admin.barriers.update `admin.barriers.update` API reference}.
       */
      update: bindApiCall<AdminBarriersUpdateArguments, AdminBarriersUpdateResponse>(this, 'admin.barriers.update'),
    },
    conversations: {
      /**
       * @description Archive a public or private channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.archive `admin.conversations.archive` API reference}.
       */
      archive: bindApiCall<AdminConversationsArchiveArguments, AdminConversationsArchiveResponse>(
        this,
        'admin.conversations.archive',
      ),
      /**
       * @description Archive public or private channels in bulk.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.bulkArchive `admin.conversations.bulkArchive` API reference}.
       */
      bulkArchive: bindApiCall<AdminConversationsBulkArchiveArguments, AdminConversationsBulkArchiveResponse>(
        this,
        'admin.conversations.bulkArchive',
      ),
      /**
       * @description Delete public or private channels in bulk.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.bulkDelete `admin.conversations.bulkDelete` API reference}.
       */
      bulkDelete: bindApiCall<AdminConversationsBulkDeleteArguments, AdminConversationsBulkDeleteResponse>(
        this,
        'admin.conversations.bulkDelete',
      ),
      /**
       * @description Move public or private channels in bulk.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.bulkMove `admin.conversations.bulkMove` API reference}.
       */
      bulkMove: bindApiCall<AdminConversationsBulkMoveArguments, AdminConversationsBulkMoveResponse>(
        this,
        'admin.conversations.bulkMove',
      ),
      /**
       * @description Exclude channels from Slack AI in bulk.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.bulkSetExcludeFromSlackAi `admin.conversations.bulkSetExcludeFromSlackAi` API reference}.
       */
      bulkSetExcludeFromSlackAi: bindApiCall<
        AdminConversationsBulkSetExcludeFromSlackAiArguments,
        AdminConversationsBulkSetExcludeFromSlackAiResponse
      >(this, 'admin.conversations.bulkSetExcludeFromSlackAi'),
      /**
       * @description Set properties on channels in bulk.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.bulkSetProperties `admin.conversations.bulkSetProperties` API reference}.
       */
      bulkSetProperties: bindApiCall<
        AdminConversationsBulkSetPropertiesArguments,
        AdminConversationsBulkSetPropertiesResponse
      >(this, 'admin.conversations.bulkSetProperties'),
      /**
       * @description Convert a public channel to a private channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.convertToPrivate `admin.conversations.convertToPrivate` API reference}.
       */
      convertToPrivate: bindApiCall<
        AdminConversationsConvertToPrivateArguments,
        AdminConversationsConvertToPrivateResponse
      >(this, 'admin.conversations.convertToPrivate'),
      /**
       * @description Convert a private channel to a public channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.convertToPublic `admin.conversations.convertToPublic` API reference}.
       */
      convertToPublic: bindApiCall<
        AdminConversationsConvertToPublicArguments,
        AdminConversationsConvertToPublicResponse
      >(this, 'admin.conversations.convertToPublic'),
      /**
       * @description Create a public or private channel-based conversation.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.create `admin.conversations.create` API reference}.
       */
      create: bindApiCall<AdminConversationsCreateArguments, AdminConversationsCreateResponse>(
        this,
        'admin.conversations.create',
      ),
      /**
       * @description Create a Salesforce channel for the corresponding object provided.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.createForObjects `admin.conversations.createForObjects` API reference}.
       */
      createForObjects: bindApiCall<
        AdminConversationsCreateForObjectsArguments,
        AdminConversationsCreateForObjectsResponse
      >(this, 'admin.conversations.createForObjects'),
      /**
       * @description Delete a public or private channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.delete `admin.conversations.delete` API reference}.
       */
      delete: bindApiCall<AdminConversationsDeleteArguments, AdminConversationsDeleteResponse>(
        this,
        'admin.conversations.delete',
      ),
      /**
       * @description Disconnect a connected channel from one or more workspaces.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.disconnectShared `admin.conversations.disconnectShared` API reference}.
       */
      disconnectShared: bindApiCall<
        AdminConversationsDisconnectSharedArguments,
        AdminConversationsDisconnectSharedResponse
      >(this, 'admin.conversations.disconnectShared'),
      ekm: {
        /**
         * @description List all disconnected channels — i.e., channels that were once connected to other workspaces
         * and then disconnected — and the corresponding original channel IDs for key revocation with EKM.
         * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.ekm.listOriginalConnectedChannelInfo `admin.conversations.ekm.listOriginalConnectedChannelInfo` API reference}.
         */
        listOriginalConnectedChannelInfo: bindApiCallWithOptionalArgument<
          AdminConversationsEKMListOriginalConnectedChannelInfoArguments,
          AdminConversationsEkmListOriginalConnectedChannelInfoResponse
        >(this, 'admin.conversations.ekm.listOriginalConnectedChannelInfo'),
      },
      /**
       * @description Get conversation preferences for a public or private channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.getConversationPrefs `admin.conversations.getConversationPrefs` API reference}.
       */
      getConversationPrefs: bindApiCall<
        AdminConversationsGetConversationPrefsArguments,
        AdminConversationsGetConversationPrefsResponse
      >(this, 'admin.conversations.getConversationPrefs'),
      /**
       * @description Get a conversation's retention policy.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.getCustomRetention `admin.conversations.getCustomRetention` API reference}.
       */
      getCustomRetention: bindApiCall<
        AdminConversationsGetCustomRetentionArguments,
        AdminConversationsGetCustomRetentionResponse
      >(this, 'admin.conversations.getCustomRetention'),
      /**
       * @description Get all the workspaces a given public or private channel is connected to within
       * this Enterprise org.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.getTeams `admin.conversations.getTeams` API reference}.
       */
      getTeams: bindApiCall<AdminConversationsGetTeamsArguments, AdminConversationsGetTeamsResponse>(
        this,
        'admin.conversations.getTeams',
      ),
      /**
       * @description Invite a user to a public or private channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.invite `admin.conversations.invite` API reference}.
       */
      invite: bindApiCall<AdminConversationsInviteArguments, AdminConversationsInviteResponse>(
        this,
        'admin.conversations.invite',
      ),
      /**
       * @description Remove multiple users from a conversation. Admin version of conversations.kick with support for bulk user removal.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.kick `admin.conversations.kick` API reference}.
       */
      kick: bindApiCall<AdminConversationsKickArguments, AdminConversationsKickResponse>(
        this,
        'admin.conversations.kick',
      ),
      /**
       * @description Link a Salesforce record to a channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.linkObjects `admin.conversations.linkObjects` API reference}.
       */
      linkObjects: bindApiCall<AdminConversationsLinkObjectsArguments, AdminConversationsLinkObjectsResponse>(
        this,
        'admin.conversations.linkObjects',
      ),
      /**
       * @description Returns channels on the given team using the filters.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.lookup `admin.conversations.lookup` API reference}.
       */
      lookup: bindApiCall<AdminConversationsLookupArguments, AdminConversationsLookupResponse>(
        this,
        'admin.conversations.lookup',
      ),
      /**
       * @description Remove a conversation's retention policy.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.removeCustomRetention `admin.conversations.removeCustomRetention` API reference}.
       */
      removeCustomRetention: bindApiCall<
        AdminConversationsRemoveCustomRetentionArguments,
        AdminConversationsRemoveCustomRetentionResponse
      >(this, 'admin.conversations.removeCustomRetention'),
      /**
       * @description Rename a public or private channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.rename `admin.conversations.rename` API reference}.
       */
      rename: bindApiCall<AdminConversationsRenameArguments, AdminConversationsRenameResponse>(
        this,
        'admin.conversations.rename',
      ),
      restrictAccess: {
        /**
         * @description Add an allowlist of IDP groups for accessing a channel.
         * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.restrictAccess.addGroup `admin.conversations.restrictAccess.addGroup` API reference}.
         */
        addGroup: bindApiCall<
          AdminConversationsRestrictAccessAddGroupArguments,
          AdminConversationsRestrictAccessAddGroupResponse
        >(this, 'admin.conversations.restrictAccess.addGroup'),
        /**
         * @description List all IDP Groups linked to a channel.
         * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.restrictAccess.listGroups `admin.conversations.restrictAccess.listGroups` API reference}.
         */
        listGroups: bindApiCall<
          AdminConversationsRestrictAccessListGroupsArguments,
          AdminConversationsRestrictAccessListGroupsResponse
        >(this, 'admin.conversations.restrictAccess.listGroups'),
        /**
         * @description Remove a linked IDP group linked from a private channel.
         * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.restrictAccess.removeGroup `admin.conversations.restrictAccess.removeGroup` API reference}.
         */
        removeGroup: bindApiCall<
          AdminConversationsRestrictAccessRemoveGroupArguments,
          AdminConversationsRestrictAccessRemoveGroupResponse
        >(this, 'admin.conversations.restrictAccess.removeGroup'),
      },
      /**
       * @description Search for public or private channels in an Enterprise organization.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.search `admin.conversations.search` API reference}.
       */
      search: bindApiCallWithOptionalArgument<AdminConversationsSearchArguments, AdminConversationsSearchResponse>(
        this,
        'admin.conversations.search',
      ),
      /**
       * @description Set the posting permissions for a public or private channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.setConversationPrefs `admin.conversations.setConversationPrefs` API reference}.
       */
      setConversationPrefs: bindApiCall<
        AdminConversationsSetConversationPrefsArguments,
        AdminConversationsSetConversationPrefsResponse
      >(this, 'admin.conversations.setConversationPrefs'),
      /**
       * @description Set a conversation's retention policy.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.setCustomRetention `admin.conversations.setCustomRetention` API reference}.
       */
      setCustomRetention: bindApiCall<
        AdminConversationsSetCustomRetentionArguments,
        AdminConversationsSetCustomRetentionResponse
      >(this, 'admin.conversations.setCustomRetention'),
      /**
       * @description Set the workspaces in an Enterprise grid org that connect to a public or private channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.setTeams `admin.conversations.setTeams` API reference}.
       */
      setTeams: bindApiCall<AdminConversationsSetTeamsArguments, AdminConversationsSetTeamsResponse>(
        this,
        'admin.conversations.setTeams',
      ),
      /**
       * @description Unarchive a public or private channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.unarchive `admin.conversations.unarchive` API reference}.
       */
      unarchive: bindApiCall<AdminConversationsUnarchiveArguments, AdminConversationsUnarchiveResponse>(
        this,
        'admin.conversations.unarchive',
      ),
      /**
       * @description Unlink a Salesforce record from a channel.
       * @see {@link https://docs.slack.dev/reference/methods/admin.conversations.unlinkObjects `admin.conversations.unlinkObjects` API reference}.
       */
      unlinkObjects: bindApiCall<AdminConversationsUnlinkObjectsArguments, AdminConversationsUnlinkObjectsResponse>(
        this,
        'admin.conversations.unlinkObjects',
      ),
    },
    emoji: {
      /**
       * @description Add an emoji.
       * @see {@link https://docs.slack.dev/reference/methods/admin.emoji.add `admin.emoji.add` API reference}.
       */
      add: bindApiCall<AdminEmojiAddArguments, AdminEmojiAddResponse>(this, 'admin.emoji.add'),
      /**
       * @description Add an emoji alias.
       * @see {@link https://docs.slack.dev/reference/methods/admin.emoji.addAlias `admin.emoji.addAlias` API reference}.
       */
      addAlias: bindApiCall<AdminEmojiAddAliasArguments, AdminEmojiAddAliasResponse>(this, 'admin.emoji.addAlias'),
      /**
       * @description List emoji for an Enterprise Grid organization.
       * @see {@link https://docs.slack.dev/reference/methods/admin.emoji.list `admin.emoji.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<AdminEmojiListArguments, AdminEmojiListResponse>(this, 'admin.emoji.list'),
      /**
       * @description Remove an emoji across an Enterprise Grid organization.
       * @see {@link https://docs.slack.dev/reference/methods/admin.emoji.remove `admin.emoji.remove` API reference}.
       */
      remove: bindApiCall<AdminEmojiRemoveArguments, AdminEmojiRemoveResponse>(this, 'admin.emoji.remove'),
      /**
       * @description Rename an emoji.
       * @see {@link https://docs.slack.dev/reference/methods/admin.emoji.rename `admin.emoji.rename` API reference}.
       */
      rename: bindApiCall<AdminEmojiRenameArguments, AdminEmojiRenameResponse>(this, 'admin.emoji.rename'),
    },
    functions: {
      /**
       * @description Look up functions by a set of apps.
       * @see {@link https://docs.slack.dev/reference/methods/admin.functions.list `admin.functions.list` API reference}.
       */
      list: bindApiCall<AdminFunctionsListArguments, AdminFunctionsListResponse>(this, 'admin.functions.list'),
      permissions: {
        /**
         * @description Lookup the visibility of multiple Slack functions and include the users if
         * it is limited to particular named entities.
         * @see {@link https://docs.slack.dev/reference/methods/admin.functions.permissions.lookup `admin.functions.permissions.lookup` API reference}.
         */
        lookup: bindApiCall<AdminFunctionsPermissionsLookupArguments, AdminFunctionsPermissionsLookupResponse>(
          this,
          'admin.functions.permissions.lookup',
        ),
        /**
         * @description Set the visibility of a Slack function and define the users or workspaces if
         * it is set to named_entities.
         * @see {@link https://docs.slack.dev/reference/methods/admin.functions.permissions.set `admin.functions.permissions.set` API reference}.
         */
        set: bindApiCall<AdminFunctionsPermissionsSetArguments, AdminFunctionsPermissionsSetResponse>(
          this,
          'admin.functions.permissions.set',
        ),
      },
    },
    inviteRequests: {
      /**
       * @description Approve a workspace invite request.
       * @see {@link https://docs.slack.dev/reference/methods/admin.inviteRequests.approve `admin.inviteRequests.approve` API reference}.
       */
      approve: bindApiCall<AdminInviteRequestsApproveArguments, AdminInviteRequestsApproveResponse>(
        this,
        'admin.inviteRequests.approve',
      ),
      approved: {
        /**
         * @description List all approved workspace invite requests.
         * @see {@link https://docs.slack.dev/reference/methods/admin.inviteRequests.approved.list `admin.inviteRequests.approved.list` API reference}.
         */
        list: bindApiCall<AdminInviteRequestsApprovedListArguments, AdminInviteRequestsApprovedListResponse>(
          this,
          'admin.inviteRequests.approved.list',
        ),
      },
      denied: {
        /**
         * @description List all denied workspace invite requests.
         * @see {@link https://docs.slack.dev/reference/methods/admin.inviteRequests.denied.list `admin.inviteRequests.denied.list` API reference}.
         */
        list: bindApiCall<AdminInviteRequestsDeniedListArguments, AdminInviteRequestsDeniedListResponse>(
          this,
          'admin.inviteRequests.denied.list',
        ),
      },
      /**
       * @description Deny a workspace invite request.
       * @see {@link https://docs.slack.dev/reference/methods/admin.inviteRequests.deny `admin.inviteRequests.deny` API reference}.
       */
      deny: bindApiCall<AdminInviteRequestsDenyArguments, AdminInviteRequestsDenyResponse>(
        this,
        'admin.inviteRequests.deny',
      ),
      /**
       * @description List all pending workspace invite requests.
       * @see {@link https://docs.slack.dev/reference/methods/admin.inviteRequests.list `admin.inviteRequests.list` API reference}.
       */
      list: bindApiCall<AdminInviteRequestsListArguments, AdminInviteRequestsListResponse>(
        this,
        'admin.inviteRequests.list',
      ),
    },
    roles: {
      /**
       * @description Adds members to the specified role with the specified scopes.
       * @see {@link https://docs.slack.dev/reference/methods/admin.roles.addAssignments `admin.roles.addAssignments` API reference}.
       */
      addAssignments: bindApiCall<AdminRolesAddAssignmentsArguments, AdminRolesAddAssignmentsResponse>(
        this,
        'admin.roles.addAssignments',
      ),
      /**
       * @description Lists assignments for all roles across entities.
       * Options to scope results by any combination of roles or entities.
       * @see {@link https://docs.slack.dev/reference/methods/admin.roles.listAssignments `admin.roles.listAssignments` API reference}.
       */
      listAssignments: bindApiCallWithOptionalArgument<
        AdminRolesListAssignmentsArguments,
        AdminRolesListAssignmentsResponse
      >(this, 'admin.roles.listAssignments'),
      /**
       * @description Removes a set of users from a role for the given scopes and entities.
       * @see {@link https://docs.slack.dev/reference/methods/admin.roles.removeAssignments `admin.roles.removeAssignments` API reference}.
       */
      removeAssignments: bindApiCall<AdminRolesRemoveAssignmentsArguments, AdminRolesRemoveAssignmentsResponse>(
        this,
        'admin.roles.removeAssignments',
      ),
    },
    slackbot: {
      skills: {
        /**
         * @description Lists metadata for Slackbot skills owned by an organization.
         * @see {@link https://docs.slack.dev/reference/methods/admin.slackbot.skills.list `admin.slackbot.skills.list` API reference}.
         */
        list: bindApiCallWithOptionalArgument<AdminSlackbotSkillsListArguments, AdminSlackbotSkillsListResponse>(
          this,
          'admin.slackbot.skills.list',
        ),
        /**
         * @description Publishes Slackbot skills to an organization's catalog.
         * @see {@link https://docs.slack.dev/reference/methods/admin.slackbot.skills.publish `admin.slackbot.skills.publish` API reference}.
         */
        publish: bindApiCall<AdminSlackbotSkillsPublishArguments, AdminSlackbotSkillsPublishResponse>(
          this,
          'admin.slackbot.skills.publish',
        ),
        /**
         * @description Sets who a Slackbot skill is automatically turned on for.
         * @see {@link https://docs.slack.dev/reference/methods/admin.slackbot.skills.setAutoEnabled `admin.slackbot.skills.setAutoEnabled` API reference}.
         */
        setAutoEnabled: bindApiCall<
          AdminSlackbotSkillsSetAutoEnabledArguments,
          AdminSlackbotSkillsSetAutoEnabledResponse
        >(this, 'admin.slackbot.skills.setAutoEnabled'),
        /**
         * @description Removes Slackbot skills from the org catalog, preserving access, libraries, and deployments.
         * @see {@link https://docs.slack.dev/reference/methods/admin.slackbot.skills.unpublish `admin.slackbot.skills.unpublish` API reference}.
         */
        unpublish: bindApiCall<AdminSlackbotSkillsUnpublishArguments, AdminSlackbotSkillsUnpublishResponse>(
          this,
          'admin.slackbot.skills.unpublish',
        ),
      },
    },
    teams: {
      admins: {
        /**
         * @description List all of the admins on a given workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.teams.admins.list `admin.teams.admins.list` API reference}.
         */
        list: bindApiCall<AdminTeamsAdminsListArguments, AdminTeamsAdminsListResponse>(this, 'admin.teams.admins.list'),
      },
      /**
       * @description Create an Enterprise team.
       * @see {@link https://docs.slack.dev/reference/methods/admin.teams.create `admin.teams.create` API reference}.
       */
      create: bindApiCall<AdminTeamsCreateArguments, AdminTeamsCreateResponse>(this, 'admin.teams.create'),
      /**
       * @description List all teams on an Enterprise organization.
       * @see {@link https://docs.slack.dev/reference/methods/admin.teams.list `admin.teams.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<AdminTeamsListArguments, AdminTeamsListResponse>(this, 'admin.teams.list'),
      owners: {
        /**
         * @description List all of the owners on a given workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.teams.owners.list `admin.teams.owners.list` API reference}.
         */
        list: bindApiCall<AdminTeamsOwnersListArguments, AdminTeamsOwnersListResponse>(this, 'admin.teams.owners.list'),
      },
      settings: {
        /**
         * @description Fetch information about settings in a workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.teams.settings.info `admin.teams.settings.info` API reference}.
         */
        info: bindApiCall<AdminTeamsSettingsInfoArguments, AdminTeamsSettingsInfoResponse>(
          this,
          'admin.teams.settings.info',
        ),
        /**
         * @description Set the default channels of a workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.teams.settings.setDefaultChannels `admin.teams.settings.setDefaultChannels` API reference}.
         */
        setDefaultChannels: bindApiCall<
          AdminTeamsSettingsSetDefaultChannelsArguments,
          AdminTeamsSettingsSetDefaultChannelsResponse
        >(this, 'admin.teams.settings.setDefaultChannels'),
        /**
         * @description Set the description of a given workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.teams.settings.setDescription `admin.teams.settings.setDescription` API reference}.
         */
        setDescription: bindApiCall<
          AdminTeamsSettingsSetDescriptionArguments,
          AdminTeamsSettingsSetDescriptionResponse
        >(this, 'admin.teams.settings.setDescription'),
        /**
         * @description Set the discoverability of a given workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.teams.settings.setDiscoverability `admin.teams.settings.setDiscoverability` API reference}.
         */
        setDiscoverability: bindApiCall<
          AdminTeamsSettingsSetDiscoverabilityArguments,
          AdminTeamsSettingsSetDiscoverabilityResponse
        >(this, 'admin.teams.settings.setDiscoverability'),
        /**
         * @description Sets the icon of a workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.teams.settings.setIcon `admin.teams.settings.setIcon` API reference}.
         */
        setIcon: bindApiCall<AdminTeamsSettingsSetIconArguments, AdminTeamsSettingsSetIconResponse>(
          this,
          'admin.teams.settings.setIcon',
        ),
        /**
         * @description Set the name of a given workspace.
         * @see {@link https://docs.slack.dev/reference/methods/admin.teams.settings.setName `admin.teams.settings.setName` API reference}.
         */
        setName: bindApiCall<AdminTeamsSettingsSetNameArguments, AdminTeamsSettingsSetNameResponse>(
          this,
          'admin.teams.settings.setName',
        ),
      },
    },
    usergroups: {
      /**
       * @description Add up to one hundred default channels to an IDP group.
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.addChannels `admin.usergroups.addChannels` API reference}.
       */
      addChannels: bindApiCall<AdminUsergroupsAddChannelsArguments, AdminUsergroupsAddChannelsResponse>(
        this,
        'admin.usergroups.addChannels',
      ),
      /**
       * @description Associate one or more default workspaces with an organization-wide IDP group.
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.addTeams `admin.usergroups.addTeams` API reference}.
       */
      addTeams: bindApiCall<AdminUsergroupsAddTeamsArguments, AdminUsergroupsAddTeamsResponse>(
        this,
        'admin.usergroups.addTeams',
      ),
      /**
       * @description Add members to an existing organizational usergroup. This method is only available to Enterprise
       * Grid organizations and to Enterprise+ workspaces with Admin API access.
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.addUsers `admin.usergroups.addUsers` API reference}.
       */
      addUsers: bindApiCall<AdminUsergroupsAddUsersArguments, AdminUsergroupsAddUsersResponse>(
        this,
        'admin.usergroups.addUsers',
      ),
      /**
       * @description Create a new organizational usergroup. This method is only available to Enterprise Grid
       * organizations and to Enterprise+ workspaces with Admin API access.
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.create `admin.usergroups.create` API reference}.
       */
      create: bindApiCall<AdminUsergroupsCreateArguments, AdminUsergroupsCreateResponse>(
        this,
        'admin.usergroups.create',
      ),
      /**
       * @description Fetch an organizational usergroup.
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.fetch `admin.usergroups.fetch` API reference}.
       */
      fetch: bindApiCall<AdminUsergroupsFetchArguments, AdminUsergroupsFetchResponse>(this, 'admin.usergroups.fetch'),
      /**
       * @description List the channels linked to an org-level IDP group (user group).
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.listChannels `admin.usergroups.listChannels` API reference}.
       */
      listChannels: bindApiCall<AdminUsergroupsListChannelsArguments, AdminUsergroupsListChannelsResponse>(
        this,
        'admin.usergroups.listChannels',
      ),
      /**
       * @description Remove one or more default channels from an org-level IDP group (user group).
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.removeChannels `admin.usergroups.removeChannels` API reference}.
       */
      removeChannels: bindApiCall<AdminUsergroupsRemoveChannelsArguments, AdminUsergroupsRemoveChannelsResponse>(
        this,
        'admin.usergroups.removeChannels',
      ),
      /**
       * @description Remove one or more default workspaces from an organization-wide IDP Group or Admin Group.
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.removeTeams `admin.usergroups.removeTeams` API reference}.
       */
      removeTeams: bindApiCall<AdminUsergroupsRemoveTeamsArguments, AdminUsergroupsRemoveTeamsResponse>(
        this,
        'admin.usergroups.removeTeams',
      ),
      /**
       * @description Remove members from an existing organizational usergroup. This method is only available to
       * Enterprise Grid organizations and to Enterprise+ workspaces with Admin API access.
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.removeUsers `admin.usergroups.removeUsers` API reference}.
       */
      removeUsers: bindApiCall<AdminUsergroupsRemoveUsersArguments, AdminUsergroupsRemoveUsersResponse>(
        this,
        'admin.usergroups.removeUsers',
      ),
      /**
       * @description Update one or more properties of an existing organizational usergroup.
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.update `admin.usergroups.update` API reference}.
       */
      update: bindApiCall<AdminUsergroupsUpdateArguments, AdminUsergroupsUpdateResponse>(
        this,
        'admin.usergroups.update',
      ),
      /**
       * @description Add members to an existing organizational usergroup in bulk via CSV upload. This method is only
       * available to Enterprise Grid organizations and to Enterprise+ workspaces with Admin API access.
       * @see {@link https://docs.slack.dev/reference/methods/admin.usergroups.uploadUsers `admin.usergroups.uploadUsers` API reference}.
       */
      uploadUsers: bindApiCall<AdminUsergroupsUploadUsersArguments, AdminUsergroupsUploadUsersResponse>(
        this,
        'admin.usergroups.uploadUsers',
      ),
    },
    users: {
      access: {
        /**
         * @description Pause access across the organization for up to 1,000 frontline members. Success means the
         * request was queued, not that all updates have completed.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.access.pause `admin.users.access.pause` API reference}.
         */
        pause: bindApiCall<AdminUsersAccessPauseArguments, AdminUsersAccessPauseResponse>(
          this,
          'admin.users.access.pause',
        ),
        /**
         * @description Resume access across the organization for up to 1,000 frontline members. Success means the
         * request was queued, not that all updates have completed.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.access.resume `admin.users.access.resume` API reference}.
         */
        resume: bindApiCall<AdminUsersAccessResumeArguments, AdminUsersAccessResumeResponse>(
          this,
          'admin.users.access.resume',
        ),
      },
      /**
       * @description Add an Enterprise user to a workspace.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.assign `admin.users.assign` API reference}.
       */
      assign: bindApiCall<AdminUsersAssignArguments, AdminUsersAssignResponse>(this, 'admin.users.assign'),
      /**
       * @description Deactivate a user from an enterprise organization and all its workspaces.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.deactivate `admin.users.deactivate` API reference}.
       */
      deactivate: bindApiCall<AdminUsersDeactivateArguments, AdminUsersDeactivateResponse>(
        this,
        'admin.users.deactivate',
      ),
      /**
       * @description Fetches the expiration timestamp for a guest.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.getExpiration `admin.users.getExpiration` API reference}.
       */
      getExpiration: bindApiCall<AdminUsersGetExpirationArguments, AdminUsersGetExpirationResponse>(
        this,
        'admin.users.getExpiration',
      ),
      /**
       * @description Invite a user to a workspace.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.invite `admin.users.invite` API reference}.
       */
      invite: bindApiCall<AdminUsersInviteArguments, AdminUsersInviteResponse>(this, 'admin.users.invite'),
      /**
       * @description List users on a workspace.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.list `admin.users.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<AdminUsersListArguments, AdminUsersListResponse>(this, 'admin.users.list'),
      /**
       * @description Remove a user from a workspace.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.remove `admin.users.remove` API reference}.
       */
      remove: bindApiCall<AdminUsersRemoveArguments, AdminUsersRemoveResponse>(this, 'admin.users.remove'),
      session: {
        /**
         * @description Clear user-specific session settings—the session duration and what happens when the client
         * closes—for a list of users.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.session.clearSettings `admin.users.session.clearSettings` API reference}.
         */
        clearSettings: bindApiCall<AdminUsersSessionClearSettingsArguments, AdminUsersSessionClearSettingsResponse>(
          this,
          'admin.users.session.clearSettings',
        ),
        /**
         * @description Get user-specific session settings—the session duration and what happens when the client
         * closes—given a list of users.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.session.getSettings `admin.users.session.getSettings` API reference}.
         */
        getSettings: bindApiCall<AdminUsersSessionGetSettingsArguments, AdminUsersSessionGetSettingsResponse>(
          this,
          'admin.users.session.getSettings',
        ),
        /**
         * @description Revoke a single session for a user. The user will be forced to login to Slack.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.session.invalidate `admin.users.session.invalidate` API reference}.
         */
        invalidate: bindApiCall<AdminUsersSessionInvalidateArguments, AdminUsersSessionInvalidateResponse>(
          this,
          'admin.users.session.invalidate',
        ),
        /**
         * @description List active user sessions for an organization.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.session.list `admin.users.session.list` API reference}.
         */
        list: bindApiCallWithOptionalArgument<AdminUsersSessionListArguments, AdminUsersSessionListResponse>(
          this,
          'admin.users.session.list',
        ),
        /**
         * @description Wipes all valid sessions on all devices for a given user.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.session.reset `admin.users.session.reset` API reference}.
         */
        reset: bindApiCall<AdminUsersSessionResetArguments, AdminUsersSessionResetResponse>(
          this,
          'admin.users.session.reset',
        ),
        /**
         * @description Enqueues an asynchronous job to wipe all valid sessions on all devices for a given user list.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.session.resetBulk `admin.users.session.resetBulk` API reference}.
         */
        resetBulk: bindApiCall<AdminUsersSessionResetBulkArguments, AdminUsersSessionResetBulkResponse>(
          this,
          'admin.users.session.resetBulk',
        ),
        /**
         * @description Configure the user-level session settings—the session duration and what happens when the client
         * closes—for one or more users.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.session.setSettings `admin.users.session.setSettings` API reference}.
         */
        setSettings: bindApiCall<AdminUsersSessionSetSettingsArguments, AdminUsersSessionSetSettingsResponse>(
          this,
          'admin.users.session.setSettings',
        ),
      },
      /**
       * @description Set an existing guest, regular user, or owner to be an admin user.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.setAdmin `admin.users.setAdmin` API reference}.
       */
      setAdmin: bindApiCall<AdminUsersSetAdminArguments, AdminUsersSetAdminResponse>(this, 'admin.users.setAdmin'),
      /**
       * @description Set an expiration for a guest user.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.setExpiration `admin.users.setExpiration` API reference}.
       */
      setExpiration: bindApiCall<AdminUsersSetExpirationArguments, AdminUsersSetExpirationResponse>(
        this,
        'admin.users.setExpiration',
      ),
      /**
       * @description Set an existing guest, regular user, or admin user to be a workspace owner.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.setOwner `admin.users.setOwner` API reference}.
       */
      setOwner: bindApiCall<AdminUsersSetOwnerArguments, AdminUsersSetOwnerResponse>(this, 'admin.users.setOwner'),
      /**
       * @description Set an existing guest user, admin user, or owner to be a regular user.
       * @see {@link https://docs.slack.dev/reference/methods/admin.users.setRegular `admin.users.setRegular` API reference}.
       */
      setRegular: bindApiCall<AdminUsersSetRegularArguments, AdminUsersSetRegularResponse>(
        this,
        'admin.users.setRegular',
      ),
      unsupportedVersions: {
        /**
         * @description Ask Slackbot to send you an export listing all workspace members using unsupported software,
         * presented as a zipped CSV file.
         * @see {@link https://docs.slack.dev/reference/methods/admin.users.unsupportedVersions.export `admin.users.unsupportedVersions.export` API reference}.
         */
        export: bindApiCall<AdminUsersUnsupportedVersionsExportArguments, AdminUsersUnsupportedVersionsExportResponse>(
          this,
          'admin.users.unsupportedVersions.export',
        ),
      },
    },
    workflows: {
      collaborators: {
        /**
         * @description Add collaborators to workflows within the team or enterprise.
         * @see {@link https://docs.slack.dev/reference/methods/admin.workflows.collaborators.add `admin.workflows.collaborators.add` API reference}.
         */
        add: bindApiCall<AdminWorkflowsCollaboratorsAddArguments, AdminWorkflowsCollaboratorsAddResponse>(
          this,
          'admin.workflows.collaborators.add',
        ),
        /**
         * @description Remove collaborators from workflows within the team or enterprise.
         * @see {@link https://docs.slack.dev/reference/methods/admin.workflows.collaborators.remove `admin.workflows.collaborators.remove` API reference}.
         */
        remove: bindApiCall<AdminWorkflowsCollaboratorsRemoveArguments, AdminWorkflowsCollaboratorsRemoveResponse>(
          this,
          'admin.workflows.collaborators.remove',
        ),
      },
      permissions: {
        /**
         * @description Look up the permissions for a set of workflows.
         * @see {@link https://docs.slack.dev/reference/methods/admin.workflows.permissions.lookup `admin.workflows.permissions.lookup` API reference}.
         */
        lookup: bindApiCall<AdminWorkflowsPermissionsLookupArguments, AdminWorkflowsPermissionsLookupResponse>(
          this,
          'admin.workflows.permissions.lookup',
        ),
      },
      /**
       * @description Search workflows within the team or enterprise.
       * @see {@link https://docs.slack.dev/reference/methods/admin.workflows.search `admin.workflows.search` API reference}.
       */
      search: bindApiCallWithOptionalArgument<AdminWorkflowsSearchArguments, AdminWorkflowsSearchResponse>(
        this,
        'admin.workflows.search',
      ),
      triggers: {
        types: {
          permissions: {
            /**
             * @description List the permissions for using each trigger type.
             * @see {@link https://docs.slack.dev/reference/methods/admin.workflows.triggers.types.permissions.lookup `admin.workflows.triggers.types.permissions.lookup` API reference}.
             */
            lookup: bindApiCall<
              AdminWorkflowsTriggersTypesPermissionsLookupArguments,
              AdminWorkflowsTriggersTypesPermissionsLookupResponse
            >(this, 'admin.workflows.triggers.types.permissions.lookup'),
          },
        },
      },
      /**
       * @description Unpublish workflows within the team or enterprise.
       * @see {@link https://docs.slack.dev/reference/methods/admin.workflows.unpublish `admin.workflows.unpublish` API reference}.
       */
      unpublish: bindApiCall<AdminWorkflowsUnpublishArguments, AdminWorkflowsUnpublishResponse>(
        this,
        'admin.workflows.unpublish',
      ),
    },
  };

  public readonly agents = {
    conversations: {
      /**
       * @description Archive a code channel.
       * @see {@link https://docs.slack.dev/reference/methods/agents.conversations.archive `agents.conversations.archive` API reference}.
       */
      archive: bindApiCall<AgentsConversationsArchiveArguments, AgentsConversationsArchiveResponse>(
        this,
        'agents.conversations.archive',
      ),
      /**
       * @description Create a dedicated code channel for an agent session.
       * @see {@link https://docs.slack.dev/reference/methods/agents.conversations.create `agents.conversations.create` API reference}.
       */
      create: bindApiCall<AgentsConversationsCreateArguments, AgentsConversationsCreateResponse>(
        this,
        'agents.conversations.create',
      ),
      /**
       * @description Fetch a canvas attached to a code channel.
       * @see {@link https://docs.slack.dev/reference/methods/agents.conversations.getCanvas `agents.conversations.getCanvas` API reference}.
       */
      getCanvas: bindApiCall<AgentsConversationsGetCanvasArguments, AgentsConversationsGetCanvasResponse>(
        this,
        'agents.conversations.getCanvas',
      ),
      /**
       * @description List the views currently attached to a code channel.
       * @see {@link https://docs.slack.dev/reference/methods/agents.conversations.listViews `agents.conversations.listViews` API reference}.
       */
      listViews: bindApiCall<AgentsConversationsListViewsArguments, AgentsConversationsListViewsResponse>(
        this,
        'agents.conversations.listViews',
      ),
      /**
       * @description Remove a view from a code channel.
       * @see {@link https://docs.slack.dev/reference/methods/agents.conversations.removeView `agents.conversations.removeView` API reference}.
       */
      removeView: bindApiCall<AgentsConversationsRemoveViewArguments, AgentsConversationsRemoveViewResponse>(
        this,
        'agents.conversations.removeView',
      ),
      /**
       * @description Replace the full markdown content of a plan canvas attached to a code channel.
       * @see {@link https://docs.slack.dev/reference/methods/agents.conversations.setCanvasContent `agents.conversations.setCanvasContent` API reference}.
       */
      setCanvasContent: bindApiCall<
        AgentsConversationsSetCanvasContentArguments,
        AgentsConversationsSetCanvasContentResponse
      >(this, 'agents.conversations.setCanvasContent'),
      /**
       * @description Register the set of agent-defined slash commands for the calling agent in a code channel.
       * @see {@link https://docs.slack.dev/reference/methods/agents.conversations.setCommands `agents.conversations.setCommands` API reference}.
       */
      setCommands: bindApiCall<AgentsConversationsSetCommandsArguments, AgentsConversationsSetCommandsResponse>(
        this,
        'agents.conversations.setCommands',
      ),
      /**
       * @description Set properties on a code channel.
       * @see {@link https://docs.slack.dev/reference/methods/agents.conversations.setProperties `agents.conversations.setProperties` API reference}.
       */
      setProperties: bindApiCall<AgentsConversationsSetPropertiesArguments, AgentsConversationsSetPropertiesResponse>(
        this,
        'agents.conversations.setProperties',
      ),
      /**
       * @description Create or update a view in a code channel.
       * @see {@link https://docs.slack.dev/reference/methods/agents.conversations.setView `agents.conversations.setView` API reference}.
       */
      setView: bindApiCall<AgentsConversationsSetViewArguments, AgentsConversationsSetViewResponse>(
        this,
        'agents.conversations.setView',
      ),
    },
    sessions: {
      /**
       * @description Rename an agent session.
       * @see {@link https://docs.slack.dev/reference/methods/agents.sessions.rename `agents.sessions.rename` API reference}.
       */
      rename: bindApiCall<AgentsSessionsRenameArguments, AgentsSessionsRenameResponse>(this, 'agents.sessions.rename'),
      /**
       * @description Set an agent session's lifecycle status, creating the session if needed.
       * @see {@link https://docs.slack.dev/reference/methods/agents.sessions.setStatus `agents.sessions.setStatus` API reference}.
       */
      setStatus: bindApiCall<AgentsSessionsSetStatusArguments, AgentsSessionsSetStatusResponse>(
        this,
        'agents.sessions.setStatus',
      ),
    },
  };

  public readonly api = {
    /**
     * @description Checks API calling code.
     * @see {@link https://docs.slack.dev/reference/methods/api.test `api.test` API reference}.
     */
    test: bindApiCallWithOptionalArgument<APITestArguments, ApiTestResponse>(this, 'api.test'),
  };

  public readonly assistant = {
    search: {
      /**
       * @description Searches messages, files, channels and users across your Slack organization.
       * @see {@link https://docs.slack.dev/reference/methods/assistant.search.context `assistant.search.context` API reference}.
       */
      context: bindApiCall<AssistantSearchContextArguments, AssistantSearchContextResponse>(
        this,
        'assistant.search.context',
      ),
      /**
       * @description Returns search capabilities on a given team.
       * @see {@link https://docs.slack.dev/reference/methods/assistant.search.info `assistant.search.info` API reference}.
       */
      info: bindApiCallWithOptionalArgument<AssistantSearchInfoArguments, AssistantSearchInfoResponse>(
        this,
        'assistant.search.info',
      ),
    },
    threads: {
      /**
       * @description Set loading status to indicate that the app is building a response.
       * @deprecated Use `agents.sessions.setStatus` instead.
       * See {@link https://docs.slack.dev/ai/migrating-to-agent-messaging#migration-replace replacing `setStatus` and `setTitle`}.
       * @see {@link https://docs.slack.dev/reference/methods/assistant.threads.setStatus `assistant.threads.setStatus` API reference}.
       */
      setStatus: bindApiCall<AssistantThreadsSetStatusArguments, AssistantThreadsSetStatusResponse>(
        this,
        'assistant.threads.setStatus',
      ),
      /**
       * @description Set suggested prompts for the user. Can suggest up to four prompts.
       * @see {@link https://docs.slack.dev/reference/methods/assistant.threads.setSuggestedPrompts `assistant.threads.setSuggestedPrompts` API reference}.
       */
      setSuggestedPrompts: bindApiCall<
        AssistantThreadsSetSuggestedPromptsArguments,
        AssistantThreadsSetSuggestedPromptsResponse
      >(this, 'assistant.threads.setSuggestedPrompts'),
      /**
       * @description Set the title of the thread. This is shown when a user views the app's chat history.
       * @deprecated Use `agents.sessions.rename` instead.
       * See {@link https://docs.slack.dev/ai/migrating-to-agent-messaging#migration-replace replacing `setStatus` and `setTitle`}.
       * @see {@link https://docs.slack.dev/reference/methods/assistant.threads.setTitle `assistant.threads.setTitle` API reference}.
       */
      setTitle: bindApiCall<AssistantThreadsSetTitleArguments, AssistantThreadsSetTitleResponse>(
        this,
        'assistant.threads.setTitle',
      ),
    },
  };

  public readonly apps = {
    auth: {
      external: {
        /**
         * @description Delete external auth tokens only on the Slack side
         * @see {@link https://docs.slack.dev/reference/methods/apps.auth.external.delete `apps.auth.external.delete` API reference}.
         */
        delete: bindApiCallWithOptionalArgument<AppsAuthExternalDeleteArguments, AppsAuthExternalDeleteResponse>(
          this,
          'apps.auth.external.delete',
        ),
        /**
         * @description Get the access token for the provided token ID
         * @see {@link https://docs.slack.dev/reference/methods/apps.auth.external.get `apps.auth.external.get` API reference}.
         */
        get: bindApiCall<AppsAuthExternalGetArguments, AppsAuthExternalGetResponse>(this, 'apps.auth.external.get'),
      },
    },
    collaborators: {
      /**
       * @description Add a collaborator to a managed app
       * @see {@link https://docs.slack.dev/reference/methods/apps.collaborators.add `apps.collaborators.add` API reference}.
       */
      add: bindApiCall<AppsCollaboratorsAddArguments, AppsCollaboratorsAddResponse>(this, 'apps.collaborators.add'),
      /**
       * @description List collaborators for a managed app
       * @see {@link https://docs.slack.dev/reference/methods/apps.collaborators.list `apps.collaborators.list` API reference}.
       */
      list: bindApiCall<AppsCollaboratorsListArguments, AppsCollaboratorsListResponse>(this, 'apps.collaborators.list'),
      /**
       * @description Remove a collaborator from a managed app
       * @see {@link https://docs.slack.dev/reference/methods/apps.collaborators.remove `apps.collaborators.remove` API reference}.
       */
      remove: bindApiCall<AppsCollaboratorsRemoveArguments, AppsCollaboratorsRemoveResponse>(
        this,
        'apps.collaborators.remove',
      ),
    },
    /**
     * @description Connect an existing app to the calling manager app so the manager app can configure it. The calling
     * user must be an owner of the app being connected.
     * @see {@link https://docs.slack.dev/reference/methods/apps.connectManager `apps.connectManager` API reference}.
     */
    connectManager: bindApiCall<AppsConnectManagerArguments, AppsConnectManagerResponse>(this, 'apps.connectManager'),
    connections: {
      /**
       * @description Generate a temporary Socket Mode WebSocket URL that your app can connect to in order to receive
       * events and interactive payloads over.
       * @see {@link https://docs.slack.dev/reference/methods/apps.connections.open `apps.connections.open` API reference}.
       */
      open: bindApiCallWithOptionalArgument<AppsConnectionsOpenArguments, AppsConnectionsOpenResponse>(
        this,
        'apps.connections.open',
      ),
    },
    /**
     * @description Disconnect the manager app from a managed app so it is no longer managed. The managed app's developer
     * regains full control.
     * @see {@link https://docs.slack.dev/reference/methods/apps.disconnectManager `apps.disconnectManager` API reference}.
     */
    disconnectManager: bindApiCall<AppsDisconnectManagerArguments, AppsDisconnectManagerResponse>(
      this,
      'apps.disconnectManager',
    ),
    event: {
      authorizations: {
        /**
         * @description Get a list of authorizations for the given event context.
         * Each authorization represents an app installation that the event is visible to.
         * @see {@link https://docs.slack.dev/reference/methods/apps.event.authorizations.list `apps.event.authorizations.list` API reference}.
         */
        list: bindApiCall<AppsEventAuthorizationsListArguments, AppsEventAuthorizationsListResponse>(
          this,
          'apps.event.authorizations.list',
        ),
      },
    },
    icon: {
      /**
       * @description Sets the app icon.
       * @see {@link https://docs.slack.dev/reference/methods/apps.icon.set `apps.icon.set` API reference}.
       */
      set: bindApiCall<AppsIconSetArguments, AppsIconSetResponse>(this, 'apps.icon.set'),
    },
    managed: {
      permissions: {
        /**
         * @description Set who can interact with a managed app.
         * @see {@link https://docs.slack.dev/reference/methods/apps.managed.permissions.set `apps.managed.permissions.set` API reference}.
         */
        set: bindApiCall<AppsManagedPermissionsSetArguments, AppsManagedPermissionsSetResponse>(
          this,
          'apps.managed.permissions.set',
        ),
      },
      teamAccess: {
        /**
         * @description Revoke a managed app's access to workspaces in an org. The app stays installed on the org, and
         * only the workspace grants named in `team_ids` are removed.
         * @see {@link https://docs.slack.dev/reference/methods/apps.managed.teamAccess.revoke `apps.managed.teamAccess.revoke` API reference}.
         */
        revoke: bindApiCall<AppsManagedTeamAccessRevokeArguments, AppsManagedTeamAccessRevokeResponse>(
          this,
          'apps.managed.teamAccess.revoke',
        ),
      },
    },
    /**
     * @description Install a managed app on behalf of a manager app.
     * @see {@link https://docs.slack.dev/reference/methods/apps.managedInstall `apps.managedInstall` API reference}.
     */
    managedInstall: bindApiCall<AppsManagedInstallArguments, AppsManagedInstallResponse>(this, 'apps.managedInstall'),
    manifest: {
      /**
       * @description Create an app from an app manifest.
       * @see {@link https://docs.slack.dev/reference/methods/apps.manifest.create `apps.manifest.create` API reference}.
       */
      create: bindApiCall<AppsManifestCreateArguments, AppsManifestCreateResponse>(this, 'apps.manifest.create'),
      /**
       * @description Permanently deletes an app created through app manifests.
       * @see {@link https://docs.slack.dev/reference/methods/apps.manifest.delete `apps.manifest.delete` API reference}.
       */
      delete: bindApiCall<AppsManifestDeleteArguments, AppsManifestDeleteResponse>(this, 'apps.manifest.delete'),
      /**
       * @description Export an app manifest from an existing app.
       * @see {@link https://docs.slack.dev/reference/methods/apps.manifest.export `apps.manifest.export` API reference}.
       */
      export: bindApiCall<AppsManifestExportArguments, AppsManifestExportResponse>(this, 'apps.manifest.export'),
      /**
       * @description Update an app from an app manifest.
       * @see {@link https://docs.slack.dev/reference/methods/apps.manifest.update `apps.manifest.update` API reference}.
       */
      update: bindApiCall<AppsManifestUpdateArguments, AppsManifestUpdateResponse>(this, 'apps.manifest.update'),
      /**
       * @description Validate an app manifest.
       * @see {@link https://docs.slack.dev/reference/methods/apps.manifest.validate `apps.manifest.validate` API reference}.
       */
      validate: bindApiCall<AppsManifestValidateArguments, AppsManifestValidateResponse>(
        this,
        'apps.manifest.validate',
      ),
    },
    /**
     * @description Uninstalls your app from a workspace.
     * @see {@link https://docs.slack.dev/reference/methods/apps.uninstall `apps.uninstall` API reference}.
     */
    uninstall: bindApiCall<AppsUninstallArguments, AppsUninstallResponse>(this, 'apps.uninstall'),
    user: {
      connection: {
        /**
         * @description Updates the connection status between an app and many users in one call, for backfilling an existing user base.
         * @see {@link https://docs.slack.dev/reference/methods/apps.user.connection.bulkUpdate `apps.user.connection.bulkUpdate` API reference}.
         */
        bulkUpdate: bindApiCall<AppsUserConnectionBulkUpdateArguments, AppsUserConnectionBulkUpdateResponse>(
          this,
          'apps.user.connection.bulkUpdate',
        ),
        /**
         * @description Opens or updates a standardized authentication modal for the calling app.
         * @see {@link https://docs.slack.dev/reference/methods/apps.user.connection.requestAuth `apps.user.connection.requestAuth` API reference}.
         */
        requestAuth: bindApiCall<AppsUserConnectionRequestAuthArguments, AppsUserConnectionRequestAuthResponse>(
          this,
          'apps.user.connection.requestAuth',
        ),
        /**
         * @description Updates the connection status between a user and an app.
         * @see {@link https://docs.slack.dev/reference/methods/apps.user.connection.update `apps.user.connection.update` API reference}.
         */
        update: bindApiCall<AppsUserConnectionUpdateArguments, AppsUserConnectionUpdateResponse>(
          this,
          'apps.user.connection.update',
        ),
      },
    },
  };

  public readonly auth = {
    /**
     * @description Revokes a token.
     * @see {@link https://docs.slack.dev/reference/methods/auth.revoke `auth.revoke` API reference}.
     */
    revoke: bindApiCallWithOptionalArgument<AuthRevokeArguments, AuthRevokeResponse>(this, 'auth.revoke'),
    teams: {
      /**
       * @description Obtain a full list of workspaces your org-wide app has been approved for.
       * @see {@link https://docs.slack.dev/reference/methods/auth.teams.list `auth.teams.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<AuthTeamsListArguments, AuthTeamsListResponse>(this, 'auth.teams.list'),
    },
    /**
     * @description Checks authentication & identity.
     * @see {@link https://docs.slack.dev/reference/methods/auth.test `auth.test` API reference}.
     */
    test: bindApiCallWithOptionalArgument<AuthTestArguments, AuthTestResponse>(this, 'auth.test'),
  };

  public readonly bookmarks = {
    /**
     * @description Add bookmark to a channel.
     * @see {@link https://docs.slack.dev/reference/methods/bookmarks.add `bookmarks.add` API reference}.
     */
    add: bindApiCall<BookmarksAddArguments | BookmarksAddFolderArguments, BookmarksAddResponse>(this, 'bookmarks.add'),
    /**
     * @description Edit bookmark.
     * @see {@link https://docs.slack.dev/reference/methods/bookmarks.edit `bookmarks.edit` API reference}.
     */
    edit: bindApiCall<BookmarksEditArguments, BookmarksEditResponse>(this, 'bookmarks.edit'),
    /**
     * @description List bookmarks for a channel.
     * @see {@link https://docs.slack.dev/reference/methods/bookmarks.list `bookmarks.list` API reference}.
     */
    list: bindApiCall<BookmarksListArguments, BookmarksListResponse>(this, 'bookmarks.list'),
    /**
     * @description Remove bookmark from a channel.
     * @see {@link https://docs.slack.dev/reference/methods/bookmarks.remove `bookmarks.remove` API reference}.
     */
    remove: bindApiCall<BookmarksRemoveArguments, BookmarksRemoveResponse>(this, 'bookmarks.remove'),
  };

  public readonly blocks = {
    /**
     * @description Validates blocks, messages, and views Block Kit JSON payloads.
     * @see {@link https://docs.slack.dev/reference/methods/blocks.validate `blocks.validate` API reference}.
     */
    validate: bindApiCallWithOptionalArgument<BlocksValidateArguments, BlocksValidateResponse>(this, 'blocks.validate'),
  };

  public readonly bots = {
    /**
     * @description Gets information about a bot user.
     * @see {@link https://docs.slack.dev/reference/methods/bots.info `bots.info` API reference}.
     */
    info: bindApiCallWithOptionalArgument<BotsInfoArguments, BotsInfoResponse>(this, 'bots.info'),
  };

  public readonly calls = {
    /**
     * @description Registers a new Call.
     * @see {@link https://docs.slack.dev/reference/methods/calls.add `calls.add` API reference}.
     */
    add: bindApiCall<CallsAddArguments, CallsAddResponse>(this, 'calls.add'),
    /**
     * @description Ends a Call.
     * @see {@link https://docs.slack.dev/reference/methods/calls.end `calls.end` API reference}.
     */
    end: bindApiCall<CallsEndArguments, CallsEndResponse>(this, 'calls.end'),
    /**
     * @description Returns information about a Call.
     * @see {@link https://docs.slack.dev/reference/methods/calls.info `calls.info` API reference}.
     */
    info: bindApiCall<CallsInfoArguments, CallsInfoResponse>(this, 'calls.info'),
    /**
     * @description Updates information about a Call.
     * @see {@link https://docs.slack.dev/reference/methods/calls.update `calls.update` API reference}.
     */
    update: bindApiCall<CallsUpdateArguments, CallsUpdateResponse>(this, 'calls.update'),
    participants: {
      /**
       * @description Registers new participants added to a Call.
       * @see {@link https://docs.slack.dev/reference/methods/calls.participants.add `calls.participants.add` API reference}.
       */
      add: bindApiCall<CallsParticipantsAddArguments, CallsParticipantsAddResponse>(this, 'calls.participants.add'),
      /**
       * @description Registers participants removed from a Call.
       * @see {@link https://docs.slack.dev/reference/methods/calls.participants.remove `calls.participants.remove` API reference}.
       */
      remove: bindApiCall<CallsParticipantsRemoveArguments, CallsParticipantsRemoveResponse>(
        this,
        'calls.participants.remove',
      ),
    },
  };

  public readonly canvases = {
    access: {
      /**
       * @description Remove access to a canvas for specified entities.
       * @see {@link https://docs.slack.dev/reference/methods/canvases.access.delete `canvases.access.delete` API reference}.
       */
      delete: bindApiCall<CanvasesAccessDeleteArguments, CanvasesAccessDeleteResponse>(this, 'canvases.access.delete'),
      /**
       * @description Sets the access level to a canvas for specified entities.
       * @see {@link https://docs.slack.dev/reference/methods/canvases.access.set `canvases.access.set` API reference}.
       */
      set: bindApiCall<CanvasesAccessSetArguments, CanvasesAccessSetResponse>(this, 'canvases.access.set'),
    },
    /**
     * @description Create Canvas for a user.
     * @see {@link https://docs.slack.dev/reference/methods/canvases.create `canvases.create` API reference}.
     */
    create: bindApiCallWithOptionalArgument<CanvasesCreateArguments, CanvasesCreateResponse>(this, 'canvases.create'),
    /**
     * @description Deletes a canvas.
     * @see {@link https://docs.slack.dev/reference/methods/canvases.delete `canvases.delete` API reference}.
     */
    delete: bindApiCall<CanvasesDeleteArguments, CanvasesDeleteResponse>(this, 'canvases.delete'),
    /**
     * @description Update an existing canvas.
     * @see {@link https://docs.slack.dev/reference/methods/canvases.edit `canvases.edit` API reference}.
     */
    edit: bindApiCall<CanvasesEditArguments, CanvasesEditResponse>(this, 'canvases.edit'),
    /**
     * @description Get the content of a canvas as markdown (default) or HTML.
     * @see {@link https://docs.slack.dev/reference/methods/canvases.getContent `canvases.getContent` API reference}.
     */
    getContent: bindApiCall<CanvasesGetContentArguments, CanvasesGetContentResponse>(this, 'canvases.getContent'),
    sections: {
      /**
       * @description Find sections matching the provided criteria.
       * @see {@link https://docs.slack.dev/reference/methods/canvases.sections.lookup `canvases.sections.lookup` API reference}.
       */
      lookup: bindApiCall<CanvasesSectionsLookupArguments, CanvasesSectionsLookupResponse>(
        this,
        'canvases.sections.lookup',
      ),
    },
  };

  public readonly chat = {
    /**
     * @description Appends text to an existing streaming conversation.
     * @see {@link https://docs.slack.dev/reference/methods/chat.appendStream `chat.appendStream` API reference}.
     */
    appendStream: bindApiCall<ChatAppendStreamArguments, ChatAppendStreamResponse>(this, 'chat.appendStream'),
    /**
     * @description Deletes a message.
     * @see {@link https://docs.slack.dev/reference/methods/chat.delete `chat.delete` API reference}.
     */
    delete: bindApiCall<ChatDeleteArguments, ChatDeleteResponse>(this, 'chat.delete'),
    /**
     * @description Deletes a pending scheduled message from the queue.
     * @see {@link https://docs.slack.dev/reference/methods/chat.deleteScheduledMessage `chat.deleteScheduledMessage` API reference}.
     */
    deleteScheduledMessage: bindApiCall<ChatDeleteScheduledMessageArguments, ChatDeleteScheduledMessageResponse>(
      this,
      'chat.deleteScheduledMessage',
    ),
    /**
     * @description Retrieve a permalink URL for a specific extant message.
     * @see {@link https://docs.slack.dev/reference/methods/chat.getPermalink `chat.getPermalink` API reference}.
     */
    getPermalink: bindApiCall<ChatGetPermalinkArguments, ChatGetPermalinkResponse>(this, 'chat.getPermalink'),
    /**
     * @description Share a me message into a channel.
     * @see {@link https://docs.slack.dev/reference/methods/chat.meMessage `chat.meMessage` API reference}.
     */
    meMessage: bindApiCall<ChatMeMessageArguments, ChatMeMessageResponse>(this, 'chat.meMessage'),
    /**
     * @description Sends an ephemeral message to a user in a channel.
     * @see {@link https://docs.slack.dev/reference/methods/chat.postEphemeral `chat.postEphemeral` API reference}.
     */
    postEphemeral: bindApiCall<ChatPostEphemeralArguments, ChatPostEphemeralResponse>(this, 'chat.postEphemeral'),
    /**
     * @description Sends a message to a channel.
     * @see {@link https://docs.slack.dev/reference/methods/chat.postMessage `chat.postMessage` API reference}.
     */
    postMessage: bindApiCall<ChatPostMessageArguments, ChatPostMessageResponse>(this, 'chat.postMessage'),
    /**
     * @description Schedules a message to be sent to a channel.
     * @see {@link https://docs.slack.dev/reference/methods/chat.scheduleMessage `chat.scheduleMessage` API reference}.
     */
    scheduleMessage: bindApiCall<ChatScheduleMessageArguments, ChatScheduleMessageResponse>(
      this,
      'chat.scheduleMessage',
    ),
    scheduledMessages: {
      /**
       * @description Returns a list of scheduled messages.
       * @see {@link https://docs.slack.dev/reference/methods/chat.scheduledMessages.list `chat.scheduledMessages.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<ChatScheduledMessagesListArguments, ChatScheduledMessagesListResponse>(
        this,
        'chat.scheduledMessages.list',
      ),
    },
    /**
     * @description Starts a new streaming conversation.
     * @see {@link https://docs.slack.dev/reference/methods/chat.startStream `chat.startStream` API reference}.
     */
    startStream: bindApiCall<ChatStartStreamArguments, ChatStartStreamResponse>(this, 'chat.startStream'),
    /**
     * @description Stops a streaming conversation.
     * @see {@link https://docs.slack.dev/reference/methods/chat.stopStream `chat.stopStream` API reference}.
     */
    stopStream: bindApiCall<ChatStopStreamArguments, ChatStopStreamResponse>(this, 'chat.stopStream'),
    /**
     * @description Provide custom unfurl behavior for user-posted URLs.
     * @see {@link https://docs.slack.dev/reference/methods/chat.unfurl `chat.unfurl` API reference}.
     */
    unfurl: bindApiCall<ChatUnfurlArguments, ChatUnfurlResponse>(this, 'chat.unfurl'),
    /**
     * @description Updates a message.
     * @see {@link https://docs.slack.dev/reference/methods/chat.update `chat.update` API reference}.
     */
    update: bindApiCall<ChatUpdateArguments, ChatUpdateResponse>(this, 'chat.update'),
  };

  public readonly conversations = {
    /**
     * @description Accepts an invitation to a Slack Connect channel.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.acceptSharedInvite `conversations.acceptSharedInvite` API reference}.
     */
    acceptSharedInvite: bindApiCall<ConversationsAcceptSharedInviteArguments, ConversationsAcceptSharedInviteResponse>(
      this,
      'conversations.acceptSharedInvite',
    ),
    /**
     * @description Approves an invitation to a Slack Connect channel.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.approveSharedInvite `conversations.approveSharedInvite` API reference}.
     */
    approveSharedInvite: bindApiCall<
      ConversationsApproveSharedInviteArguments,
      ConversationsApproveSharedInviteResponse
    >(this, 'conversations.approveSharedInvite'),
    /**
     * @description Archives a conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.archive `conversations.archive` API reference}.
     */
    archive: bindApiCall<ConversationsArchiveArguments, ConversationsArchiveResponse>(this, 'conversations.archive'),
    canvases: {
      /**
       * @description Create a Channel Canvas for a channel.
       * @see {@link https://docs.slack.dev/reference/methods/conversations.canvases.create `conversations.canvases.create` API reference}.
       */
      create: bindApiCall<ConversationsCanvasesCreateArguments, ConversationsCanvasesCreateResponse>(
        this,
        'conversations.canvases.create',
      ),
    },
    /**
     * @description Closes a direct message or multi-person direct message.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.close `conversations.close` API reference}.
     */
    close: bindApiCall<ConversationsCloseArguments, ConversationsCloseResponse>(this, 'conversations.close'),
    /**
     * @description Initiates a public or private channel-based conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.create `conversations.create` API reference}.
     */
    create: bindApiCall<ConversationsCreateArguments, ConversationsCreateResponse>(this, 'conversations.create'),
    /**
     * @description Declines an invitation to a Slack Connect channel.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.declineSharedInvite `conversations.declineSharedInvite` API reference}.
     */
    declineSharedInvite: bindApiCall<
      ConversationsDeclineSharedInviteArguments,
      ConversationsDeclineSharedInviteResponse
    >(this, 'conversations.declineSharedInvite'),
    externalInvitePermissions: {
      /**
       * @description Convert a team in a shared channel from an External Limited channel to a fully shared Slack
       * Connect channel or vice versa.
       * @see {@link https://docs.slack.dev/reference/methods/conversations.externalInvitePermissions.set `conversations.externalInvitePermissions.set` API reference}.
       */
      set: bindApiCall<
        ConversationsExternalInvitePermissionsSetArguments,
        ConversationsExternalInvitePermissionsSetResponse
      >(this, 'conversations.externalInvitePermissions.set'),
    },
    /**
     * @description Fetches a conversation's history of messages and events.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.history `conversations.history` API reference}.
     */
    history: bindApiCall<ConversationsHistoryArguments, ConversationsHistoryResponse>(this, 'conversations.history'),
    /**
     * @description Retrieve information about a conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.info `conversations.info` API reference}.
     */
    info: bindApiCall<ConversationsInfoArguments, ConversationsInfoResponse>(this, 'conversations.info'),
    /**
     * @description Invites users to a channel.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.invite `conversations.invite` API reference}.
     */
    invite: bindApiCall<ConversationsInviteArguments, ConversationsInviteResponse>(this, 'conversations.invite'),
    /**
     * @description Sends an invitation to a Slack Connect channel.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.inviteShared `conversations.inviteShared` API reference}.
     */
    inviteShared: bindApiCall<ConversationsInviteSharedArguments, ConversationsInviteSharedResponse>(
      this,
      'conversations.inviteShared',
    ),
    /**
     * @description Joins an existing conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.join `conversations.join` API reference}.
     */
    join: bindApiCall<ConversationsJoinArguments, ConversationsJoinResponse>(this, 'conversations.join'),
    /**
     * @description Removes a user from a conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.kick `conversations.kick` API reference}.
     */
    kick: bindApiCall<ConversationsKickArguments, ConversationsKickResponse>(this, 'conversations.kick'),
    /**
     * @description Leaves a conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.leave `conversations.leave` API reference}.
     */
    leave: bindApiCall<ConversationsLeaveArguments, ConversationsLeaveResponse>(this, 'conversations.leave'),
    /**
     * @description List all channels in a Slack team.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.list `conversations.list` API reference}.
     */
    list: bindApiCallWithOptionalArgument<ConversationsListArguments, ConversationsListResponse>(
      this,
      'conversations.list',
    ),
    /**
     * @description Lists shared channel invites that have been generated or received but have not been approved by
     * all parties.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.listConnectInvites `conversations.listConnectInvites` API reference}.
     */
    listConnectInvites: bindApiCallWithOptionalArgument<
      ConversationsListConnectInvitesArguments,
      ConversationsListConnectInvitesResponse
    >(this, 'conversations.listConnectInvites'),
    /**
     * @description Sets the read cursor in a channel.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.mark `conversations.mark` API reference}.
     */
    mark: bindApiCall<ConversationsMarkArguments, ConversationsMarkResponse>(this, 'conversations.mark'),
    /**
     * @description Retrieve members of a conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.members `conversations.members` API reference}.
     */
    members: bindApiCall<ConversationsMembersArguments, ConversationsMembersResponse>(this, 'conversations.members'),
    /**
     * @description Opens or resumes a direct message or multi-person direct message.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.open `conversations.open` API reference}.
     */
    open: bindApiCall<ConversationsOpenArguments, ConversationsOpenResponse>(this, 'conversations.open'),
    /**
     * @description Renames a conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.rename `conversations.rename` API reference}.
     */
    rename: bindApiCall<ConversationsRenameArguments, ConversationsRenameResponse>(this, 'conversations.rename'),
    /**
     * @description Retrieve a thread of messages posted to a conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.replies `conversations.replies` API reference}.
     */
    replies: bindApiCall<ConversationsRepliesArguments, ConversationsRepliesResponse>(this, 'conversations.replies'),
    requestSharedInvite: {
      /**
       * @description Approves a request to add an external user to a channel and sends them a Slack Connect invite.
       * @see {@link https://docs.slack.dev/reference/methods/conversations.requestSharedInvite.approve `conversations.requestSharedInvite.approve` API reference}.
       */
      approve: bindApiCall<
        ConversationsRequestSharedInviteApproveArguments,
        ConversationsRequestSharedInviteApproveResponse
      >(this, 'conversations.requestSharedInvite.approve'),
      /**
       * @description Denies a request to invite an external user to a channel.
       * @see {@link https://docs.slack.dev/reference/methods/conversations.requestSharedInvite.deny `conversations.requestSharedInvite.deny` API reference}.
       */
      deny: bindApiCall<ConversationsRequestSharedInviteDenyArguments, ConversationsRequestSharedInviteDenyResponse>(
        this,
        'conversations.requestSharedInvite.deny',
      ),
      /**
       * @description Lists requests to add external users to channels with ability to filter.
       * @see {@link https://docs.slack.dev/reference/methods/conversations.requestSharedInvite.list `conversations.requestSharedInvite.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<
        ConversationsRequestSharedInviteListArguments,
        ConversationsRequestSharedInviteListResponse
      >(this, 'conversations.requestSharedInvite.list'),
    },
    /**
     * @description Sets the purpose for a conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.setPurpose `conversations.setPurpose` API reference}.
     */
    setPurpose: bindApiCall<ConversationsSetPurposeArguments, ConversationsSetPurposeResponse>(
      this,
      'conversations.setPurpose',
    ),
    /**
     * @description Sets the topic for a conversation.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.setTopic `conversations.setTopic` API reference}.
     */
    setTopic: bindApiCall<ConversationsSetTopicArguments, ConversationsSetTopicResponse>(
      this,
      'conversations.setTopic',
    ),
    /**
     * @description Reverses conversation archival.
     * @see {@link https://docs.slack.dev/reference/methods/conversations.unarchive `conversations.unarchive` API reference}.
     */
    unarchive: bindApiCall<ConversationsUnarchiveArguments, ConversationsUnarchiveResponse>(
      this,
      'conversations.unarchive',
    ),
  };

  public readonly dialog = {
    /**
     * @description Open a dialog with a user.
     * @see {@link https://docs.slack.dev/reference/methods/dialog.open `dialog.open` API reference}.
     */
    open: bindApiCall<DialogOpenArguments, DialogOpenResponse>(this, 'dialog.open'),
  };

  public readonly dnd = {
    /**
     * @description Ends the current user's Do Not Disturb session immediately.
     * @see {@link https://docs.slack.dev/reference/methods/dnd.endDnd `dnd.endDnd` API reference}.
     */
    endDnd: bindApiCallWithOptionalArgument<DndEndDndArguments, DndEndDndResponse>(this, 'dnd.endDnd'),
    /**
     * @description Ends the current user's snooze mode immediately.
     * @see {@link https://docs.slack.dev/reference/methods/dnd.endSnooze `dnd.endSnooze` API reference}.
     */
    endSnooze: bindApiCallWithOptionalArgument<DndEndSnoozeArguments, DndEndSnoozeResponse>(this, 'dnd.endSnooze'),
    /**
     * @description Retrieves a user's current Do Not Disturb status.
     * @see {@link https://docs.slack.dev/reference/methods/dnd.info `dnd.info` API reference}.
     */
    info: bindApiCallWithOptionalArgument<DndInfoArguments, DndInfoResponse>(this, 'dnd.info'),
    /**
     * @description Turns on Do Not Disturb mode for the current user, or changes its duration.
     * @see {@link https://docs.slack.dev/reference/methods/dnd.setSnooze `dnd.setSnooze` API reference}.
     */
    setSnooze: bindApiCall<DndSetSnoozeArguments, DndSetSnoozeResponse>(this, 'dnd.setSnooze'),
    /**
     * @description Retrieves the Do Not Disturb status for up to 50 users on a team.
     * @see {@link https://docs.slack.dev/reference/methods/dnd.teamInfo `dnd.teamInfo` API reference}.
     */
    teamInfo: bindApiCall<DndTeamInfoArguments, DndTeamInfoResponse>(this, 'dnd.teamInfo'),
  };

  public readonly emoji = {
    /**
     * @description Lists custom emoji for a team.
     * @see {@link https://docs.slack.dev/reference/methods/emoji.list `emoji.list` API reference}.
     */
    list: bindApiCallWithOptionalArgument<EmojiListArguments, EmojiListResponse>(this, 'emoji.list'),
  };

  public readonly entity = {
    /**
     * @description Acknowledge a comment post, edit, or delete on a Work Object.
     * @see {@link https://docs.slack.dev/reference/methods/entity.acknowledgeCommentAction `entity.acknowledgeCommentAction` API reference}.
     */
    acknowledgeCommentAction: bindApiCall<
      EntityAcknowledgeCommentActionArguments,
      EntityAcknowledgeCommentActionResponse
    >(this, 'entity.acknowledgeCommentAction'),
    /**
     * @description Provide comments for work objects.
     * @see {@link https://docs.slack.dev/reference/methods/entity.presentComments `entity.presentComments` API reference}.
     */
    presentComments: bindApiCall<EntityPresentCommentsArguments, EntityPresentCommentsResponse>(
      this,
      'entity.presentComments',
    ),
    /**
     * @description Provide information about the entity to be displayed in the flexpane.
     * @see {@link https://docs.slack.dev/reference/methods/entity.presentDetails `entity.presentDetails` API reference}.
     */
    presentDetails: bindApiCall<EntityPresentDetailsArguments, EntityPresentDetailsResponse>(
      this,
      'entity.presentDetails',
    ),
  };

  public readonly files = {
    /**
     * @description Finishes an upload started with {@link https://docs.slack.dev/reference/methods/files.getUploadURLExternal `files.getUploadURLExternal`}.
     * @see {@link https://docs.slack.dev/reference/methods/files.completeUploadExternal `files.completeUploadExternal` API reference}.
     */
    completeUploadExternal: bindApiCall<FilesCompleteUploadExternalArguments, FilesCompleteUploadExternalResponse>(
      this,
      'files.completeUploadExternal',
    ),
    /**
     * @description Deletes a file.
     * @see {@link https://docs.slack.dev/reference/methods/files.delete `files.delete` API reference}.
     */
    delete: bindApiCall<FilesDeleteArguments, FilesDeleteResponse>(this, 'files.delete'),
    /**
     * @description Gets a URL for an edge external file upload.
     * @see {@link https://docs.slack.dev/reference/methods/files.getUploadURLExternal `files.getUploadURLExternal` API reference}.
     */
    getUploadURLExternal: bindApiCall<FilesGetUploadURLExternalArguments, FilesGetUploadURLExternalResponse>(
      this,
      'files.getUploadURLExternal',
    ),
    /**
     * @description Gets information about a file.
     * @see {@link https://docs.slack.dev/reference/methods/files.info `files.info` API reference}.
     */
    info: bindApiCall<FilesInfoArguments, FilesInfoResponse>(this, 'files.info'),
    /**
     * @description List files for a team, in a channel, or from a user with applied filters.
     * @see {@link https://docs.slack.dev/reference/methods/files.list `files.list` API reference}.
     */
    list: bindApiCall<FilesListArguments, FilesListResponse>(this, 'files.list'),
    /**
     * @description Revokes public/external sharing access for a file.
     * @see {@link https://docs.slack.dev/reference/methods/files.revokePublicURL `files.revokePublicURL` API reference}.
     */
    revokePublicURL: bindApiCall<FilesRevokePublicURLArguments, FilesRevokePublicURLResponse>(
      this,
      'files.revokePublicURL',
    ),
    /**
     * @description Enables a file for public/external sharing.
     * @see {@link https://docs.slack.dev/reference/methods/files.sharedPublicURL `files.sharedPublicURL` API reference}.
     */
    sharedPublicURL: bindApiCall<FilesSharedPublicURLArguments, FilesSharedPublicURLResponse>(
      this,
      'files.sharedPublicURL',
    ),
    /**
     * @description Custom method to support a new way of uploading files to Slack.
     * Supports a single file upload
     * Supply:
     * - (required) single file or content
     * - (optional) channel, alt_txt, snippet_type,
     * Supports multiple file uploads
     * Supply:
     * - multiple upload_files
     * Will try to honor both single file or content data supplied as well
     * as multiple file uploads property.
     * @see {@link https://docs.slack.dev/tools/node-slack-sdk/web-api/#upload-a-file `@slack/web-api` Upload a file documentation}.
     */
    uploadV2: bindFilesUploadV2<FilesUploadV2Arguments, WebAPICallResult>(this),
    comments: {
      /**
       * @description Deletes an existing comment on a file.
       * @see {@link https://docs.slack.dev/reference/methods/files.comments.delete `files.comments.delete` API reference}.
       */
      delete: bindApiCall<FilesCommentsDeleteArguments, FilesCommentsDeleteResponse>(this, 'files.comments.delete'),
    },
    remote: {
      /**
       * @description Adds a file from a remote service.
       * @see {@link https://docs.slack.dev/reference/methods/files.remote.add `files.remote.add` API reference}.
       */
      add: bindApiCall<FilesRemoteAddArguments, FilesRemoteAddResponse>(this, 'files.remote.add'),
      /**
       * @description Retrieve information about a remote file added to Slack.
       * @see {@link https://docs.slack.dev/reference/methods/files.remote.info `files.remote.info` API reference}.
       */
      info: bindApiCall<FilesRemoteInfoArguments, FilesRemoteInfoResponse>(this, 'files.remote.info'),
      /**
       * @description List remote files added to Slack.
       * @see {@link https://docs.slack.dev/reference/methods/files.remote.list `files.remote.list` API reference}.
       */
      list: bindApiCall<FilesRemoteListArguments, FilesRemoteListResponse>(this, 'files.remote.list'),
      /**
       * @description Remove a remote file.
       * @see {@link https://docs.slack.dev/reference/methods/files.remote.remove `files.remote.remove` API reference}.
       */
      remove: bindApiCall<FilesRemoteRemoveArguments, FilesRemoteRemoveResponse>(this, 'files.remote.remove'),
      /**
       * @description Share a remote file into a channel.
       * @see {@link https://docs.slack.dev/reference/methods/files.remote.share `files.remote.share` API reference}.
       */
      share: bindApiCall<FilesRemoteShareArguments, FilesRemoteShareResponse>(this, 'files.remote.share'),
      /**
       * @description Updates an existing remote file.
       * @see {@link https://docs.slack.dev/reference/methods/files.remote.update `files.remote.update` API reference}.
       */
      update: bindApiCall<FilesRemoteUpdateArguments, FilesRemoteUpdateResponse>(this, 'files.remote.update'),
    },
  };

  public readonly functions = {
    /**
     * @description Signal the failure to execute a Custom Function.
     * @see {@link https://docs.slack.dev/reference/methods/functions.completeError `functions.completeError` API reference}.
     */
    completeError: bindApiCall<FunctionsCompleteErrorArguments, FunctionsCompleteErrorResponse>(
      this,
      'functions.completeError',
    ),
    /**
     * @description Signal the successful completion of a Custom Function.
     * @see {@link https://docs.slack.dev/reference/methods/functions.completeSuccess `functions.completeSuccess` API reference}.
     */
    completeSuccess: bindApiCall<FunctionsCompleteSuccessArguments, FunctionsCompleteSuccessResponse>(
      this,
      'functions.completeSuccess',
    ),
    distributions: {
      permissions: {
        /**
         * @description Grant users access to a custom slack function if its permission_type is set to named_entities
         * @see {@link https://docs.slack.dev/reference/methods/functions.distributions.permissions.add `functions.distributions.permissions.add` API reference}.
         */
        add: bindApiCall<FunctionsDistributionsPermissionsAddArguments, FunctionsDistributionsPermissionsAddResponse>(
          this,
          'functions.distributions.permissions.add',
        ),
        /**
         * @description List the access type of a custom slack function and include the users, team or org ids with access if its permission_type is set to named_entities
         * @see {@link https://docs.slack.dev/reference/methods/functions.distributions.permissions.list `functions.distributions.permissions.list` API reference}.
         */
        list: bindApiCall<
          FunctionsDistributionsPermissionsListArguments,
          FunctionsDistributionsPermissionsListResponse
        >(this, 'functions.distributions.permissions.list'),
        /**
         * @description Revoke user access to a custom slack function if permission_type set to named_entities
         * @see {@link https://docs.slack.dev/reference/methods/functions.distributions.permissions.remove `functions.distributions.permissions.remove` API reference}.
         */
        remove: bindApiCall<
          FunctionsDistributionsPermissionsRemoveArguments,
          FunctionsDistributionsPermissionsRemoveResponse
        >(this, 'functions.distributions.permissions.remove'),
        /**
         * @description Set the access type of a custom slack function and define the users, team or org ids to be granted access if permission_type is set to named_entities
         * @see {@link https://docs.slack.dev/reference/methods/functions.distributions.permissions.set `functions.distributions.permissions.set` API reference}.
         */
        set: bindApiCall<FunctionsDistributionsPermissionsSetArguments, FunctionsDistributionsPermissionsSetResponse>(
          this,
          'functions.distributions.permissions.set',
        ),
      },
    },
    workflows: {
      steps: {
        /**
         * @description List the steps of a specific function of a workflow's versions
         * @see {@link https://docs.slack.dev/reference/methods/functions.workflows.steps.list `functions.workflows.steps.list` API reference}.
         */
        list: bindApiCall<FunctionsWorkflowsStepsListArguments, FunctionsWorkflowsStepsListResponse>(
          this,
          'functions.workflows.steps.list',
        ),
        responses: {
          /**
           * @description Download form responses of a workflow
           * @see {@link https://docs.slack.dev/reference/methods/functions.workflows.steps.responses.export `functions.workflows.steps.responses.export` API reference}.
           */
          export: bindApiCall<
            FunctionsWorkflowsStepsResponsesExportArguments,
            FunctionsWorkflowsStepsResponsesExportResponse
          >(this, 'functions.workflows.steps.responses.export'),
        },
      },
    },
  };

  public readonly migration = {
    /**
     * @description For Enterprise Grid workspaces, map local user IDs to global user IDs.
     * @see {@link https://docs.slack.dev/reference/methods/migration.exchange `migration.exchange` API reference}.
     */
    exchange: bindApiCall<MigrationExchangeArguments, MigrationExchangeResponse>(this, 'migration.exchange'),
  };

  public readonly oauth = {
    /**
     * @description Exchanges a temporary OAuth verifier code for an access token.
     * @deprecated This is a legacy method only used by classic Slack apps. Use `oauth.v2.access` for new Slack apps.
     * @see {@link https://docs.slack.dev/reference/methods/oauth.access `oauth.access` API reference}.
     */
    access: bindApiCall<OAuthAccessArguments, OauthAccessResponse>(this, 'oauth.access'),
    v2: {
      /**
       * @description Exchanges a temporary OAuth verifier code for an access token.
       * @see {@link https://docs.slack.dev/reference/methods/oauth.v2.access `oauth.v2.access` API reference}.
       */
      access: bindApiCall<OAuthV2AccessArguments, OauthV2AccessResponse>(this, 'oauth.v2.access'),
      /**
       * @description Call this to rotate the secret on an old API token with a short secret. Must be paired with a
       * call to oauth.v2.completeShortTokenRotation to confirm the change.
       * @see {@link https://docs.slack.dev/reference/methods/oauth.v2.beginShortTokenRotation `oauth.v2.beginShortTokenRotation` API reference}.
       */
      beginShortTokenRotation: bindApiCall<
        OAuthV2BeginShortTokenRotationArguments,
        OauthV2BeginShortTokenRotationResponse
      >(this, 'oauth.v2.beginShortTokenRotation'),
      /**
       * @description Call this to finish rotating the secret on an old API token with a short secret. Must be paired
       * with a call to oauth.v2.beginShortTokenRotation to start the process.
       * @see {@link https://docs.slack.dev/reference/methods/oauth.v2.completeShortTokenRotation `oauth.v2.completeShortTokenRotation` API reference}.
       */
      completeShortTokenRotation: bindApiCall<
        OAuthV2CompleteShortTokenRotationArguments,
        OauthV2CompleteShortTokenRotationResponse
      >(this, 'oauth.v2.completeShortTokenRotation'),
      /**
       * @description Exchanges a legacy access token for a new expiring access token and refresh token.
       * @see {@link https://docs.slack.dev/reference/methods/oauth.v2.exchange `oauth.v2.exchange` API reference}.
       */
      exchange: bindApiCall<OAuthV2ExchangeArguments, OauthV2ExchangeResponse>(this, 'oauth.v2.exchange'),
      user: {
        /**
         * @description Exchanges a temporary OAuth verifier code for a user access token.
         * @see {@link https://docs.slack.dev/reference/methods/oauth.v2.user.access `oauth.v2.user.access` API reference}.
         */
        access: bindApiCallWithOptionalArgument<OAuthV2UserAccessArguments, OauthV2UserAccessResponse>(
          this,
          'oauth.v2.user.access',
        ),
      },
    },
  };

  public readonly openid = {
    connect: {
      /**
       * @description Exchanges a temporary OAuth verifier code for an access token for {@link https://docs.slack.dev/authentication/sign-in-with-slack Sign in with Slack}.
       * @see {@link https://docs.slack.dev/reference/methods/openid.connect.token `openid.connect.token` API reference}.
       */
      token: bindApiCall<OpenIDConnectTokenArguments, OpenIDConnectTokenResponse>(this, 'openid.connect.token'),
      /**
       * @description Get the identity of a user who has authorized {@link https://docs.slack.dev/authentication/sign-in-with-slack Sign in with Slack}.
       * @see {@link https://docs.slack.dev/reference/methods/openid.connect.userInfo `openid.connect.userInfo` API reference}.
       */
      userInfo: bindApiCallWithOptionalArgument<OpenIDConnectUserInfoArguments, OpenIDConnectUserInfoResponse>(
        this,
        'openid.connect.userInfo',
      ),
    },
  };

  public readonly pins = {
    /**
     * @description Pins an item to a channel.
     * @see {@link https://docs.slack.dev/reference/methods/pins.add `pins.add` API reference}.
     */
    add: bindApiCall<PinsAddArguments, PinsAddResponse>(this, 'pins.add'),
    /**
     * @description Lists items pinned to a channel.
     * @see {@link https://docs.slack.dev/reference/methods/pins.list `pins.list` API reference}.
     */
    list: bindApiCall<PinsListArguments, PinsListResponse>(this, 'pins.list'),
    /**
     * @description Un-pins an item from a channel.
     * @see {@link https://docs.slack.dev/reference/methods/pins.remove `pins.remove` API reference}.
     */
    remove: bindApiCall<PinsRemoveArguments, PinsRemoveResponse>(this, 'pins.remove'),
  };

  public readonly reactions = {
    /**
     * @description Adds a reaction to an item.
     * @see {@link https://docs.slack.dev/reference/methods/reactions.add `reactions.add` API reference}.
     */
    add: bindApiCall<ReactionsAddArguments, ReactionsAddResponse>(this, 'reactions.add'),
    /**
     * @description Gets reactions for an item.
     * @see {@link https://docs.slack.dev/reference/methods/reactions.get `reactions.get` API reference}.
     */
    get: bindApiCall<ReactionsGetArguments, ReactionsGetResponse>(this, 'reactions.get'),
    /**
     * @description List reactions made by a user.
     * @see {@link https://docs.slack.dev/reference/methods/reactions.list `reactions.list` API reference}.
     */
    list: bindApiCallWithOptionalArgument<ReactionsListArguments, ReactionsListResponse>(this, 'reactions.list'),
    /**
     * @description Removes a reaction from an item.
     * @see {@link https://docs.slack.dev/reference/methods/reactions.remove `reactions.remove` API reference}.
     */
    remove: bindApiCall<ReactionsRemoveArguments, ReactionsRemoveResponse>(this, 'reactions.remove'),
  };

  // TODO: keep tabs on reminders APIs, may be deprecated once Later list APIs land
  // See: https://docs.slack.dev/changelog/2023-07-its-later-already-for-stars-and-reminders
  public readonly reminders = {
    /**
     * @description Creates a reminder.
     * @see {@link https://docs.slack.dev/reference/methods/reminders.add `reminders.add` API reference}.
     */
    add: bindApiCall<RemindersAddArguments, RemindersAddResponse>(this, 'reminders.add'),
    /**
     * @description Marks a reminder as complete.
     * @see {@link https://docs.slack.dev/reference/methods/reminders.complete `reminders.complete` API reference}.
     */
    complete: bindApiCall<RemindersCompleteArguments, RemindersCompleteResponse>(this, 'reminders.complete'),
    /**
     * @description Deletes a reminder.
     * @see {@link https://docs.slack.dev/reference/methods/reminders.delete `reminders.delete` API reference}.
     */
    delete: bindApiCall<RemindersDeleteArguments, RemindersDeleteResponse>(this, 'reminders.delete'),
    /**
     * @description Gets information about a reminder.
     * @see {@link https://docs.slack.dev/reference/methods/reminders.info `reminders.info` API reference}.
     */
    info: bindApiCall<RemindersInfoArguments, RemindersInfoResponse>(this, 'reminders.info'),
    /**
     * @description Lists all reminders created by or for a given user.
     * @see {@link https://docs.slack.dev/reference/methods/reminders.list `reminders.list` API reference}.
     */
    list: bindApiCallWithOptionalArgument<RemindersListArguments, RemindersListResponse>(this, 'reminders.list'),
  };

  public readonly rtm = {
    /**
     * @description Starts a Real Time Messaging session.
     * @see {@link https://docs.slack.dev/reference/methods/rtm.connect `rtm.connect` API reference}.
     */
    connect: bindApiCallWithOptionalArgument<RTMConnectArguments, RtmConnectResponse>(this, 'rtm.connect'),
  };

  public readonly search = {
    /**
     * @description Searches for messages and files matching a query.
     * @see {@link https://docs.slack.dev/reference/methods/search.all `search.all` API reference}.
     */
    all: bindApiCall<SearchAllArguments, SearchAllResponse>(this, 'search.all'),
    /**
     * @description Searches for files matching a query.
     * @see {@link https://docs.slack.dev/reference/methods/search.files `search.files` API reference}.
     */
    files: bindApiCall<SearchFilesArguments, SearchFilesResponse>(this, 'search.files'),
    /**
     * @description Searches for messages matching a query.
     * @see {@link https://docs.slack.dev/reference/methods/search.messages `search.messages` API reference}.
     */
    messages: bindApiCall<SearchMessagesArguments, SearchMessagesResponse>(this, 'search.messages'),
  };

  public readonly slackbot = {
    feedback: {
      /**
       * @description List the feedback people gave Slackbot in this org, newest first. Only the last 30 days are kept.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.feedback.list `slackbot.feedback.list` API reference}.
       */
      list: bindApiCall<SlackbotFeedbackListArguments, SlackbotFeedbackListResponse>(this, 'slackbot.feedback.list'),
    },
    skillSets: {
      /**
       * @description Creates an empty, private Slackbot skill set and attempts to add it to the caller's library.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skillSets.create `slackbot.skillSets.create` API reference}.
       */
      create: bindApiCall<SlackbotSkillSetsCreateArguments, SlackbotSkillSetsCreateResponse>(
        this,
        'slackbot.skillSets.create',
      ),
      /**
       * @description Deletes a Slackbot skill set. The skills in it, and their library entries, are kept.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skillSets.delete `slackbot.skillSets.delete` API reference}.
       */
      delete: bindApiCall<SlackbotSkillSetsDeleteArguments, SlackbotSkillSetsDeleteResponse>(
        this,
        'slackbot.skillSets.delete',
      ),
      /**
       * @description Returns one Slackbot skill set and the skills in it, in display order.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skillSets.info `slackbot.skillSets.info` API reference}.
       */
      info: bindApiCall<SlackbotSkillSetsInfoArguments, SlackbotSkillSetsInfoResponse>(this, 'slackbot.skillSets.info'),
      items: {
        /**
         * @description Adds skills to a Slackbot skill set.
         * @see {@link https://docs.slack.dev/reference/methods/slackbot.skillSets.items.add `slackbot.skillSets.items.add` API reference}.
         */
        add: bindApiCall<SlackbotSkillSetsItemsAddArguments, SlackbotSkillSetsItemsAddResponse>(
          this,
          'slackbot.skillSets.items.add',
        ),
        /**
         * @description Removes skills from a Slackbot skill set.
         * @see {@link https://docs.slack.dev/reference/methods/slackbot.skillSets.items.remove `slackbot.skillSets.items.remove` API reference}.
         */
        remove: bindApiCall<SlackbotSkillSetsItemsRemoveArguments, SlackbotSkillSetsItemsRemoveResponse>(
          this,
          'slackbot.skillSets.items.remove',
        ),
      },
      library: {
        /**
         * @description Adds a Slackbot skill set to the caller's library.
         * @see {@link https://docs.slack.dev/reference/methods/slackbot.skillSets.library.add `slackbot.skillSets.library.add` API reference}.
         */
        add: bindApiCall<SlackbotSkillSetsLibraryAddArguments, SlackbotSkillSetsLibraryAddResponse>(
          this,
          'slackbot.skillSets.library.add',
        ),
        /**
         * @description Removes a Slackbot skill set from the caller's library.
         * @see {@link https://docs.slack.dev/reference/methods/slackbot.skillSets.library.remove `slackbot.skillSets.library.remove` API reference}.
         */
        remove: bindApiCall<SlackbotSkillSetsLibraryRemoveArguments, SlackbotSkillSetsLibraryRemoveResponse>(
          this,
          'slackbot.skillSets.library.remove',
        ),
      },
      /**
       * @description Lists Slackbot skill sets from the caller's point of view. The skills in each set are not included.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skillSets.list `slackbot.skillSets.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<SlackbotSkillSetsListArguments, SlackbotSkillSetsListResponse>(
        this,
        'slackbot.skillSets.list',
      ),
      /**
       * @description Changes a Slackbot skill set's display name or description.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skillSets.update `slackbot.skillSets.update` API reference}.
       */
      update: bindApiCall<SlackbotSkillSetsUpdateArguments, SlackbotSkillSetsUpdateResponse>(
        this,
        'slackbot.skillSets.update',
      ),
    },
    skills: {
      /**
       * @description Creates a skill from markdown instructions, or turns an existing canvas the caller owns into a skill.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skills.create `slackbot.skills.create` API reference}.
       */
      create: bindApiCall<SlackbotSkillsCreateArguments, SlackbotSkillsCreateResponse>(this, 'slackbot.skills.create'),
      /**
       * @description Deletes a Slackbot skill and its canvas, and removes it from every library, skill set, and the org catalog.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skills.delete `slackbot.skills.delete` API reference}.
       */
      delete: bindApiCall<SlackbotSkillsDeleteArguments, SlackbotSkillsDeleteResponse>(this, 'slackbot.skills.delete'),
      /**
       * @description Returns one Slackbot skill, including its instructions.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skills.info `slackbot.skills.info` API reference}.
       */
      info: bindApiCall<SlackbotSkillsInfoArguments, SlackbotSkillsInfoResponse>(this, 'slackbot.skills.info'),
      library: {
        /**
         * @description Turns a skill on in the caller's Slackbot library.
         * @see {@link https://docs.slack.dev/reference/methods/slackbot.skills.library.add `slackbot.skills.library.add` API reference}.
         */
        add: bindApiCall<SlackbotSkillsLibraryAddArguments, SlackbotSkillsLibraryAddResponse>(
          this,
          'slackbot.skills.library.add',
        ),
        /**
         * @description Turns a skill off in the caller's Slackbot library.
         * @see {@link https://docs.slack.dev/reference/methods/slackbot.skills.library.remove `slackbot.skills.library.remove` API reference}.
         */
        remove: bindApiCall<SlackbotSkillsLibraryRemoveArguments, SlackbotSkillsLibraryRemoveResponse>(
          this,
          'slackbot.skills.library.remove',
        ),
      },
      /**
       * @description Lists Slackbot skills from the caller's point of view. Instructions are not included.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skills.list `slackbot.skills.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<SlackbotSkillsListArguments, SlackbotSkillsListResponse>(
        this,
        'slackbot.skills.list',
      ),
      /**
       * @description Changes a Slackbot skill's instructions or metadata.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.skills.update `slackbot.skills.update` API reference}.
       */
      update: bindApiCall<SlackbotSkillsUpdateArguments, SlackbotSkillsUpdateResponse>(this, 'slackbot.skills.update'),
    },
    traces: {
      /**
       * @description List Slackbot traces in this org as OTLP JSON, oldest first. Only the last 30 days are kept.
       * Traces are loaded once a day, so a trace can take up to a day to show up. When pulling on a schedule, leave a
       * gap of a day or more between `until` and now.
       * @see {@link https://docs.slack.dev/reference/methods/slackbot.traces.list `slackbot.traces.list` API reference}.
       */
      list: bindApiCall<SlackbotTracesListArguments, SlackbotTracesListResponse>(this, 'slackbot.traces.list'),
    },
  };

  public readonly slackLists = {
    access: {
      /**
       * @description Delete access for specified entities.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.access.delete `slackLists.access.delete` API reference}.
       */
      delete: bindApiCall<SlackListsAccessDeleteArguments, SlackListsAccessDeleteResponse>(
        this,
        'slackLists.access.delete',
      ),
      /**
       * @description Set access level for specified entities.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.access.set `slackLists.access.set` API reference}.
       */
      set: bindApiCall<SlackListsAccessSetArguments, SlackListsAccessSetResponse>(this, 'slackLists.access.set'),
    },
    /**
     * @description Create a List.
     * @see {@link https://docs.slack.dev/reference/methods/slackLists.create `slackLists.create` API reference}.
     */
    create: bindApiCall<SlackListsCreateArguments, SlackListsCreateResponse>(this, 'slackLists.create'),
    download: {
      /**
       * @description Get download job status.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.download.get `slackLists.download.get` API reference}.
       */
      get: bindApiCall<SlackListsDownloadGetArguments, SlackListsDownloadGetResponse>(this, 'slackLists.download.get'),
      /**
       * @description Start a download job for a list.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.download.start `slackLists.download.start` API reference}.
       */
      start: bindApiCall<SlackListsDownloadStartArguments, SlackListsDownloadStartResponse>(
        this,
        'slackLists.download.start',
      ),
    },
    items: {
      /**
       * @description Create a list item.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.items.create `slackLists.items.create` API reference}.
       */
      create: bindApiCall<SlackListsItemsCreateArguments, SlackListsItemsCreateResponse>(
        this,
        'slackLists.items.create',
      ),
      /**
       * @description Delete a list item.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.items.delete `slackLists.items.delete` API reference}.
       */
      delete: bindApiCall<SlackListsItemsDeleteArguments, SlackListsItemsDeleteResponse>(
        this,
        'slackLists.items.delete',
      ),
      /**
       * @description Delete multiple list items.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.items.deleteMultiple `slackLists.items.deleteMultiple` API reference}.
       */
      deleteMultiple: bindApiCall<SlackListsItemsDeleteMultipleArguments, SlackListsItemsDeleteMultipleResponse>(
        this,
        'slackLists.items.deleteMultiple',
      ),
      /**
       * @description Get info about a list item.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.items.info `slackLists.items.info` API reference}.
       */
      info: bindApiCall<SlackListsItemsInfoArguments, SlackListsItemsInfoResponse>(this, 'slackLists.items.info'),
      /**
       * @description Get records from a List.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.items.list `slackLists.items.list` API reference}.
       */
      list: bindApiCall<SlackListsItemsListArguments, SlackListsItemsListResponse>(this, 'slackLists.items.list'),
      /**
       * @description Update a list item.
       * @see {@link https://docs.slack.dev/reference/methods/slackLists.items.update `slackLists.items.update` API reference}.
       */
      update: bindApiCall<SlackListsItemsUpdateArguments, SlackListsItemsUpdateResponse>(
        this,
        'slackLists.items.update',
      ),
    },
    /**
     * @description Update a list.
     * @see {@link https://docs.slack.dev/reference/methods/slackLists.update `slackLists.update` API reference}.
     */
    update: bindApiCall<SlackListsUpdateArguments, SlackListsUpdateResponse>(this, 'slackLists.update'),
  };

  public readonly team = {
    /**
     * @description Gets the access logs for the current team.
     * @see {@link https://docs.slack.dev/reference/methods/team.accessLogs `team.accessLogs` API reference}.
     */
    accessLogs: bindApiCallWithOptionalArgument<TeamAccessLogsArguments, TeamAccessLogsResponse>(
      this,
      'team.accessLogs',
    ),
    /**
     * @description Gets billable users information for the current team.
     * @see {@link https://docs.slack.dev/reference/methods/team.billableInfo `team.billableInfo` API reference}.
     */
    billableInfo: bindApiCallWithOptionalArgument<TeamBillableInfoArguments, TeamBillableInfoResponse>(
      this,
      'team.billableInfo',
    ),
    billing: {
      /**
       * @description Reads a workspace's billing plan information.
       * @see {@link https://docs.slack.dev/reference/methods/team.billing.info `team.billing.info` API reference}.
       */
      info: bindApiCall<TeamBillingInfoArguments, TeamBillingInfoResponse>(this, 'team.billing.info'),
    },
    externalTeams: {
      /**
       * @description Disconnect an external organization.
       * @see {@link https://docs.slack.dev/reference/methods/team.externalTeams.disconnect `team.externalTeams.disconnect` API reference}.
       */
      disconnect: bindApiCall<TeamExternalTeamsDisconnectArguments, TeamExternalTeamsDisconnectResponse>(
        this,
        'team.externalTeams.disconnect',
      ),
      /**
       * @description Returns a list of all the external teams connected and details about the connection.
       * @see {@link https://docs.slack.dev/reference/methods/team.externalTeams.list `team.externalTeams.list` API reference}.
       */
      list: bindApiCall<TeamExternalTeamsListArguments, TeamExternalTeamsListResponse>(this, 'team.externalTeams.list'),
    },
    /**
     * @description Gets information about the current team.
     * @see {@link https://docs.slack.dev/reference/methods/team.info `team.info` API reference}.
     */
    info: bindApiCallWithOptionalArgument<TeamInfoArguments, TeamInfoResponse>(this, 'team.info'),
    /**
     * @description Gets the integration logs for the current team.
     * @see {@link https://docs.slack.dev/reference/methods/team.integrationLogs `team.integrationLogs` API reference}.
     */
    integrationLogs: bindApiCallWithOptionalArgument<TeamIntegrationLogsArguments, TeamIntegrationLogsResponse>(
      this,
      'team.integrationLogs',
    ),
    preferences: {
      /**
       * @description Retrieve a list of a workspace's team preferences.
       * @see {@link https://docs.slack.dev/reference/methods/team.preferences.list `team.preferences.list` API reference}.
       */
      list: bindApiCallWithOptionalArgument<TeamPreferencesListArguments, TeamPreferencesListResponse>(
        this,
        'team.preferences.list',
      ),
    },
    profile: {
      /**
       * @description Retrieve a team's profile.
       * @see {@link https://docs.slack.dev/reference/methods/team.profile.get `team.profile.get` API reference}.
       */
      get: bindApiCallWithOptionalArgument<TeamProfileGetArguments, TeamProfileGetResponse>(this, 'team.profile.get'),
    },
  };

  public readonly todos = {
    /**
     * @description Creates a to-do for the calling user, either a free-text to-do or one sourced from a Slack message.
     * @see {@link https://docs.slack.dev/reference/methods/todos.create `todos.create` API reference}.
     */
    create: bindApiCall<TodosCreateArguments, TodosCreateResponse>(this, 'todos.create'),
    /**
     * @description Returns the user's to-dos, including messages and files they've saved to act on, manually created
     * to-dos, and Salesforce task to-dos.
     * @see {@link https://docs.slack.dev/reference/methods/todos.list `todos.list` API reference}.
     */
    list: bindApiCallWithOptionalArgument<TodosListArguments, TodosListResponse>(this, 'todos.list'),
    /**
     * @description Updates one of the user's to-dos: mark it complete, reschedule it, snooze it, or retitle a manual
     * to-do. A Salesforce task to-do can only be snoozed or woken with this method.
     * @see {@link https://docs.slack.dev/reference/methods/todos.update `todos.update` API reference}.
     */
    update: bindApiCall<TodosUpdateArguments, TodosUpdateResponse>(this, 'todos.update'),
  };

  public readonly tooling = {
    tokens: {
      /**
       * @description Exchanges a refresh token for a new app configuration token.
       * @see {@link https://docs.slack.dev/reference/methods/tooling.tokens.rotate `tooling.tokens.rotate` API reference}.
       */
      rotate: bindApiCall<ToolingTokensRotateArguments, ToolingTokensRotateResponse>(this, 'tooling.tokens.rotate'),
    },
  };

  public readonly usergroups = {
    /**
     * @description Create a User Group.
     * @see {@link https://docs.slack.dev/reference/methods/usergroups.create `usergroups.create` API reference}.
     */
    create: bindApiCall<UsergroupsCreateArguments, UsergroupsCreateResponse>(this, 'usergroups.create'),
    /**
     * @description Disable an existing User Group.
     * @see {@link https://docs.slack.dev/reference/methods/usergroups.disable `usergroups.disable` API reference}.
     */
    disable: bindApiCall<UsergroupsDisableArguments, UsergroupsDisableResponse>(this, 'usergroups.disable'),
    /**
     * @description Enable an existing User Group.
     * @see {@link https://docs.slack.dev/reference/methods/usergroups.enable `usergroups.enable` API reference}.
     */
    enable: bindApiCall<UsergroupsEnableArguments, UsergroupsEnableResponse>(this, 'usergroups.enable'),
    /**
     * @description List all User Groups for a team.
     * @see {@link https://docs.slack.dev/reference/methods/usergroups.list `usergroups.list` API reference}.
     */
    list: bindApiCallWithOptionalArgument<UsergroupsListArguments, UsergroupsListResponse>(this, 'usergroups.list'),
    /**
     * @description Update an existing User Group.
     * @see {@link https://docs.slack.dev/reference/methods/usergroups.update `usergroups.update` API reference}.
     */
    update: bindApiCall<UsergroupsUpdateArguments, UsergroupsUpdateResponse>(this, 'usergroups.update'),
    users: {
      /**
       * @description List all users in a User Group.
       * @see {@link https://docs.slack.dev/reference/methods/usergroups.users.list `usergroups.users.list` API reference}.
       */
      list: bindApiCall<UsergroupsUsersListArguments, UsergroupsUsersListResponse>(this, 'usergroups.users.list'),
      /**
       * @description Update the list of users in a User Group.
       * @see {@link https://docs.slack.dev/reference/methods/usergroups.users.update `usergroups.users.update` API reference}.
       */
      update: bindApiCall<UsergroupsUsersUpdateArguments, UsergroupsUsersUpdateResponse>(
        this,
        'usergroups.users.update',
      ),
    },
  };

  public readonly users = {
    /**
     * @description List conversations the calling user may access.
     * @see {@link https://docs.slack.dev/reference/methods/users.conversations `users.conversations` API reference}.
     */
    conversations: bindApiCall<UsersConversationsArguments, UsersConversationsResponse>(this, 'users.conversations'),
    /**
     * @description Delete the user profile photo.
     * @see {@link https://docs.slack.dev/reference/methods/users.deletePhoto `users.deletePhoto` API reference}.
     */
    deletePhoto: bindApiCall<UsersDeletePhotoArguments, UsersDeletePhotoResponse>(this, 'users.deletePhoto'),
    discoverableContacts: {
      /**
       * @description Lookup an email address to see if someone is on Slack.
       * @see {@link https://docs.slack.dev/reference/methods/users.discoverableContacts.lookup `users.discoverableContacts.lookup` API reference}.
       */
      lookup: bindApiCall<UsersDiscoverableContactsLookupArguments, UsersDiscoverableContactsLookupResponse>(
        this,
        'users.discoverableContacts.lookup',
      ),
    },
    /**
     * @description Gets user presence information.
     * @see {@link https://docs.slack.dev/reference/methods/users.getPresence `users.getPresence` API reference}.
     */
    getPresence: bindApiCall<UsersGetPresenceArguments, UsersGetPresenceResponse>(this, 'users.getPresence'),
    /**
     * @description Get a user's identity.
     * @see {@link https://docs.slack.dev/reference/methods/users.identity `users.identity` API reference}.
     */
    identity: bindApiCall<UsersIdentityArguments, UsersIdentityResponse>(this, 'users.identity'),
    /**
     * @description Gets information about a user.
     * @see {@link https://docs.slack.dev/reference/methods/users.info `users.info` API reference}.
     */
    info: bindApiCall<UsersInfoArguments, UsersInfoResponse>(this, 'users.info'),
    /**
     * @description Lists all users in a Slack team.
     * @see {@link https://docs.slack.dev/reference/methods/users.list `users.list` API reference}.
     */
    list: bindApiCall<UsersListArguments, UsersListResponse>(this, 'users.list'),
    /**
     * @description Find a user with an email address.
     * @see {@link https://docs.slack.dev/reference/methods/users.lookupByEmail `users.lookupByEmail` API reference}.
     */
    lookupByEmail: bindApiCall<UsersLookupByEmailArguments, UsersLookupByEmailResponse>(this, 'users.lookupByEmail'),
    /**
     * @description Set the user profile photo.
     * @see {@link https://docs.slack.dev/reference/methods/users.setPhoto `users.setPhoto` API reference}.
     */
    setPhoto: bindApiCall<UsersSetPhotoArguments, UsersSetPhotoResponse>(this, 'users.setPhoto'),
    /**
     * @description Manually sets user presence.
     * @see {@link https://docs.slack.dev/reference/methods/users.setPresence `users.setPresence` API reference}.
     */
    setPresence: bindApiCall<UsersSetPresenceArguments, UsersSetPresenceResponse>(this, 'users.setPresence'),
    profile: {
      /**
       * @description Retrieve a user's profile information, including their custom status.
       * @see {@link https://docs.slack.dev/reference/methods/users.profile.get `users.profile.get` API reference}.
       */
      get: bindApiCall<UsersProfileGetArguments, UsersProfileGetResponse>(this, 'users.profile.get'),
      /**
       * @description Set a user's profile information, including custom status.
       * @see {@link https://docs.slack.dev/reference/methods/users.profile.set `users.profile.set` API reference}.
       */
      set: bindApiCall<UsersProfileSetArguments, UsersProfileSetResponse>(this, 'users.profile.set'),
    },
  };

  public readonly views = {
    /**
     * @description Open a view for a user.
     * @see {@link https://docs.slack.dev/reference/methods/views.open `views.open` API reference}.
     */
    open: bindApiCall<ViewsOpenArguments, ViewsOpenResponse>(this, 'views.open'),
    /**
     * @description Publish a static view for a user.
     * @see {@link https://docs.slack.dev/reference/methods/views.publish `views.publish` API reference}.
     */
    publish: bindApiCall<ViewsPublishArguments, ViewsPublishResponse>(this, 'views.publish'),
    /**
     * @description Push a view onto the stack of a root view.
     * @see {@link https://docs.slack.dev/reference/methods/views.push `views.push` API reference}.
     */
    push: bindApiCall<ViewsPushArguments, ViewsPushResponse>(this, 'views.push'),
    /**
     * @description Update an existing view.
     * @see {@link https://docs.slack.dev/reference/methods/views.update `views.update` API reference}.
     */
    update: bindApiCall<ViewsUpdateArguments, ViewsUpdateResponse>(this, 'views.update'),
  };

  // ------------------
  // Deprecated methods
  // ------------------
  // TODO: breaking changes for future majors:
  // - stars.* methods are marked as deprecated in favor of todos.*; these will see an official sunsetting timeline

  public readonly stars = {
    /**
     * @description Save an item for later. Formerly known as adding a star.
     * @deprecated Stars can still be added but they can no longer be viewed or interacted with by end-users. Use `todos.create` to save a message instead.
     * See {@link https://docs.slack.dev/changelog/2023-07-its-later-already-for-stars-and-reminders our post on stars and the Later list}.
     * @see {@link https://docs.slack.dev/reference/methods/stars.add `stars.add` API reference}.
     */
    add: bindApiCall<StarsAddRemoveArguments, StarsAddResponse>(this, 'stars.add'),
    /**
     * @description List a user's saved items, formerly known as stars.
     * @deprecated Stars can still be listed but they can no longer be viewed or interacted with by end-users. Use `todos.list` instead.
     * See {@link https://docs.slack.dev/changelog/2023-07-its-later-already-for-stars-and-reminders our post on stars and the Later list}.
     * @see {@link https://docs.slack.dev/reference/methods/stars.list `stars.list` API reference}.
     */
    list: bindApiCall<StarsListArguments, StarsListResponse>(this, 'stars.list'),
    /**
     * @description Remove a saved item from a user's saved items, formerly known as stars.
     * @deprecated Stars can still be removed but they can no longer be viewed or interacted with by end-users. Use `todos.update` to mark a to-do completed instead.
     * See {@link https://docs.slack.dev/changelog/2023-07-its-later-already-for-stars-and-reminders our post on stars and the Later list}.
     * @see {@link https://docs.slack.dev/reference/methods/stars.remove `stars.remove` API reference}.
     */
    remove: bindApiCall<StarsAddRemoveArguments, StarsRemoveResponse>(this, 'stars.remove'),
  };

  public readonly workflows = {
    featured: {
      /**
       * @description Add featured workflows to a channel.
       * @see {@link https://docs.slack.dev/reference/methods/workflows.featured.add `workflows.featured.add` API reference}.
       */
      add: bindApiCall<WorkflowsFeaturedAddArguments, WorkflowsFeaturedAddResponse>(this, 'workflows.featured.add'),
      /**
       * @description List the featured workflows for specified channels.
       * @see {@link https://docs.slack.dev/reference/methods/workflows.featured.list `workflows.featured.list` API reference}.
       */
      list: bindApiCall<WorkflowsFeaturedListArguments, WorkflowsFeaturedListResponse>(this, 'workflows.featured.list'),
      /**
       * @description Remove featured workflows from a channel.
       * @see {@link https://docs.slack.dev/reference/methods/workflows.featured.remove `workflows.featured.remove` API reference}.
       */
      remove: bindApiCall<WorkflowsFeaturedRemoveArguments, WorkflowsFeaturedRemoveResponse>(
        this,
        'workflows.featured.remove',
      ),
      /**
       * @description Set featured workflows for a channel.
       * @see {@link https://docs.slack.dev/reference/methods/workflows.featured.set `workflows.featured.set` API reference}.
       */
      set: bindApiCall<WorkflowsFeaturedSetArguments, WorkflowsFeaturedSetResponse>(this, 'workflows.featured.set'),
    },
    triggers: {
      permissions: {
        /**
         * @description Allows users to run a trigger that has its permission type set to named_entities
         * @see {@link https://docs.slack.dev/reference/methods/workflows.triggers.permissions.add `workflows.triggers.permissions.add` API reference}.
         */
        add: bindApiCall<WorkflowsTriggersPermissionsAddArguments, WorkflowsTriggersPermissionsAddResponse>(
          this,
          'workflows.triggers.permissions.add',
        ),
        /**
         * @description Returns the permission type of a trigger and if applicable, includes the entities that have been granted access
         * @see {@link https://docs.slack.dev/reference/methods/workflows.triggers.permissions.list `workflows.triggers.permissions.list` API reference}.
         */
        list: bindApiCall<WorkflowsTriggersPermissionsListArguments, WorkflowsTriggersPermissionsListResponse>(
          this,
          'workflows.triggers.permissions.list',
        ),
        /**
         * @description Revoke an entity's access to a trigger that has its permission type set to named_entities
         * @see {@link https://docs.slack.dev/reference/methods/workflows.triggers.permissions.remove `workflows.triggers.permissions.remove` API reference}.
         */
        remove: bindApiCall<WorkflowsTriggersPermissionsRemoveArguments, WorkflowsTriggersPermissionsRemoveResponse>(
          this,
          'workflows.triggers.permissions.remove',
        ),
        /**
         * @description Set the permission type for who can run a trigger
         * @see {@link https://docs.slack.dev/reference/methods/workflows.triggers.permissions.set `workflows.triggers.permissions.set` API reference}.
         */
        set: bindApiCall<WorkflowsTriggersPermissionsSetArguments, WorkflowsTriggersPermissionsSetResponse>(
          this,
          'workflows.triggers.permissions.set',
        ),
      },
    },
  };
}

export * from '@slack/types';
