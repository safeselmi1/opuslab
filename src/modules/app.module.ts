import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"
import { APP_FILTER } from "@nestjs/core"
import { MongooseModule } from "@nestjs/mongoose"
import { SentryModule } from "@sentry/nestjs/setup"
import { AllExceptionFilter } from "src/common/all-exceptions.filter"
import { ValidateMongoId } from "src/common/validate-mongo-id.pipe"

import { ConfirmModule } from "./account/confirm/confirm.module"
import { RequestConfirmModule } from "./account/request_confirm/request-confirm.module"
import { CreateUserModule } from "./admin/create_user/create-user.module"
import { ListStudentEnrolledPathsModule } from "./admin/list_student_enrolled_paths/list-student-enrolled-paths.module"
import { GetAffectedCohortModule } from "./affected_cohort/get_affected_cohort/get-affected-cohort.module"
import { GetAffectedCohortDetailsModule } from "./affected_cohort/get_affected_cohort_details/get-affected-cohort-details.module"
import { GetAffectedCohortFollowUpSessionModule } from "./affected_cohort/get_affected_cohort_follow-up_session/get-affected-cohort-follow-up-session.module"
import { GetAffectedCohortMaterialModule } from "./affected_cohort/get_affected_cohort_material/get-affected-cohort-material.module"
import { GetAffectedCohortMaterialDetailsModule } from "./affected_cohort/get_affected_cohort_material_details/get-affected-cohort-material-details.module"
import { GetAffectedCohortMaterialSubmissionFeedbackModule } from "./affected_cohort/get_affected_cohort_material_submission_feedback/get-affected-cohort-material-submission-feedback.module"
import { GetAffectedCohortMemberModule } from "./affected_cohort/get_affected_cohort_member/get-affected-cohort-member.module"
import { GetAffectedCohortPathDetailsModule } from "./affected_cohort/get_affected_cohort_path_details/get-affected-cohort-path-details.module"
import { GetAffectedCohortPathQuizDetailsModule } from "./affected_cohort/get_affected_cohort_path_quiz_details/get-affected-cohort-path-quiz-details.module"
import { GetAffectedCohortQuizChoiceQuestionModule } from "./affected_cohort/get_affected_cohort_quiz_choice_question/get-affected-cohort-quiz-choice-question.module"
import { GetAffectedCohortStudentMaterialSubmissionModule } from "./affected_cohort/get_affected_cohort_student_material_submission/get-affected-cohort-student-material-submission.module"
import { ListAffectedCohortEventsModule } from "./affected_cohort/list_affected_cohort_event/list-affected-cohort-event.module"
import { ListAffectedCohortFollowUpSessionsModule } from "./affected_cohort/list_affected_cohort_follow-up_sessions/list-affected-cohort-follow-up-sessions.module"
import { ListAffectedCohortInstructorsModule } from "./affected_cohort/list_affected_cohort_instructors/list-affected-cohort-instructors.module"
import { ListAffectedCohortMaterialsModule } from "./affected_cohort/list_affected_cohort_materials/list-affected-cohort-materials.module"
import { ListAffectedCohortMaterialsSubmissionsModule } from "./affected_cohort/list_affected_cohort_materials_submissions/list-affected-cohort-materials-submissions.module"
import { ListAffectedCohortMemberActivitiesModule } from "./affected_cohort/list_affected_cohort_member_activities/list-affected-cohort-member-activities.module"
import { ListAffectedCohortMembersModule } from "./affected_cohort/list_affected_cohort_members/list-affected-cohort-members.module"
import { ListAffectedCohortPathItemsModule } from "./affected_cohort/list_affected_cohort_path_items/list-affected-cohort-path-items.module"
import { ListAffectedCohortQuizSubQuizzesModule } from "./affected_cohort/list_affected_cohort_quiz_sub_quizzes/list-affected-cohort-quiz-sub-quizzes.module"
import { ListAffectedCohortStudentQuizzesSubmissionsModule } from "./affected_cohort/list_affected_cohort_student_quizzes_submission/list-affected-cohort-student-quizzes-submissions.module"
import { ListAffectedCohortsModule } from "./affected_cohort/list_affected_cohorts/list-affected-cohorts.module"
import { RemoveAffectedCohortFollowUpSessionModule } from "./affected_cohort/remove_affected_cohort_follow-up_session/remove-affected-cohort-follow-up-session.module"
import { RescheduleAffectedCohortFollowUpSessionModule } from "./affected_cohort/reschedule_affected_cohort_follow-up_session/reschedule-affected-cohort-follow-up-session.module"
import { ScheduleAffectedCohortFollowUpSessionModule } from "./affected_cohort/schedule_affected_cohort_follow-up_session/schedule-affected-cohort-follow-up-session.module"
import { SubmitMaterialFeedbackModule } from "./affected_cohort/submit_material_feedback/submit-material-feedback.module"
import { ToggleAffectedCohortFollowUpSessionStatusModule } from "./affected_cohort/toggle_affected_cohort_follow-up_session_status/toggle-affected-cohort-follow-up-session-status.module"
import { CollectAnalyticsDataModule } from "./analytics/collect_analytics_data/collect-analytics-data.module"
import { LoginModule } from "./auth/login/login.module"
import { LogoutModule } from "./auth/logout/logout.module"
import { RefreshModule } from "./auth/refresh/refresh.module"
import { CreateChallengeModule } from "./challenge/create_challenge/create-challenge.module"
import { GetChallengeModule } from "./challenge/get_challenge/get-challenge.module"
import { ListChallengesModule } from "./challenge/list_challenges/list-challenges.module"
import { UpdateChallengeModule } from "./challenge/update_challenge/update-challenge.module"
import { GetChallengeSubmissionModule } from "./challenge_review/get_challenge_submission/get-challenge-submission.module"
import { GetReviewChallengeDetailsModule } from "./challenge_review/get_review_challenge_details/get-review-challenge-details.module"
import { ListChallengeSubmissionsModule } from "./challenge_review/list_challenge_submissions/list-challenge-submissions.module"
import { ListReviewChallengesModule } from "./challenge_review/list_review_challenges/list-review-challenges.module"
import { RateChallengeModule } from "./challenge_review/rate_challenge/rate-challenge.module"
import { CreateCheckpointModule } from "./checkpoint/create_checkpoint/create-checkpoint.module"
import { GetCheckpointModule } from "./checkpoint/get_checkpoint/get-checkpoint.module"
import { UpdateCheckpointModule } from "./checkpoint/update_checkpoint/update-checkpoint.module"
import { GetCompletedCheckpointFeedbackModule } from "./checkpoint_feedback/get_completed_checkpoint_feedback/get-completed-checkpoint-feedback.module"
import { CreateChoiceQuestionModule } from "./choice_question/create_choice_question/create-choice-question.module"
import { GetChoiceQuestionModule } from "./choice_question/get_choice_question/get-choice-question.module"
import { UpdateChoiceQuestionModule } from "./choice_question/update_choice_question/update-choice-question.module"
import { CreateCohortModule } from "./cohort/create_cohort/create-cohort.module"
import { DeleteCohortModule } from "./cohort/delete_cohort/delete-cohort.module"
import { GetCohortDetailsModule } from "./cohort/get_cohort/get-cohort.module"
import { ListCohortsModule } from "./cohort/list_cohorts/list-cohorts.module"
import { ToggleCohortStatusModule } from "./cohort/toggle_cohort_status/toggle-cohort-status.module"
import { UpdateCohortModule } from "./cohort/update_cohort/update-cohort.module"
import { AddCohortInstructorModule } from "./cohort_instructor/add_cohort_instructor/add-cohort-instructor.module"
import { ExpelCohortInstructorModule } from "./cohort_instructor/expel_cohort_instructor/expel-cohort-instructor.module"
import { GetCohortInstructorModule } from "./cohort_instructor/get_cohort_instructor/get-cohort-instructor.module"
import { ListCohortInstructorsModule } from "./cohort_instructor/list_cohort_instructors/list-cohort-instructors.module"
import { AddCohortMemberModule } from "./cohort_member/add_cohort_member/add-cohort-member.module"
import { ExpelCohortMemberModule } from "./cohort_member/expel_member/expel-cohort-member.module"
import { GetCohortMemberModule } from "./cohort_member/get_cohort_member/get-cohort-member.module"
import { ListCohortMembersModule } from "./cohort_member/list_cohort_members/list-cohort-members.module"
import { GetCheckpointDetailsModule } from "./completed_checkpoint/get_checkpoint_details/get-checkpoint-details.module"
import { GetCheckpointMetadataModule } from "./completed_checkpoint/get_checkpoint_metadata/get-checkpoint-metadata.module"
import { GetCompletedCheckpointModule } from "./completed_checkpoint/get_completed_checkpoint/get-completed-checkpoint.module"
import { StartCheckpointModule } from "./completed_checkpoint/start_checkpoint/start-checkpoint.module"
import { UploadCheckpointModule } from "./completed_checkpoint/upload_checkpoint/upload-checkpoint.module"
import { CompleteChoiceQuestionModule } from "./completed_choice_question/complete_choice_question/complete-choice-question.module"
import { GetChoiceQuestionDetailsModule } from "./completed_choice_question/get_choice_question_details/get-choice-question-details.module"
import { GetCompletedChoiceQuestionModule } from "./completed_choice_question/get_completed_choice_question/get-completed-choice-question.module"
import { RevealQuestionHintModule } from "./completed_choice_question/reveal_question_hint/reveal-question-hint.module"
import { GetCompletedNodeModule } from "./completed_node/get_completed_node/get-completed-node.module"
import { ListCompletedNodesModule } from "./completed_node/list_completed_nodes/list-completed-nodes.module"
import { GetCompletedQuizModule } from "./completed_quiz/get_completed_quiz/get-completed-quiz.module"
import { GetQuizDetailsModule } from "./completed_quiz/get_quiz_details/get-quiz-details.module"
import { GetQuizMetadataModule } from "./completed_quiz/get_quiz_metadata/get-quiz-metadata.module"
import { StartQuizModule } from "./completed_quiz/start_quiz/start-quiz.module"
import { CompleteSkillModule } from "./completed_skill/complete_skill/complete-skill.module"
import { GetCompletedSkillModule } from "./completed_skill/get_completed_skill/get-completed-skill.module"
import { GetSkillDetailsModule } from "./completed_skill/get_skill_details/get-skill-details.module"
import { GetSkillMetadataModule } from "./completed_skill/get_skill_metadata/get-skill-metadata.module"
import { StartSkillModule } from "./completed_skill/start_skill/start-skill.module"
import { ListCompletedQuizSubQuizzesMetadataModule } from "./completed_sub_quiz/list_completed_quiz_sub_quizzes_metadata/list-completed-quiz-sub-quizzes-metadata.module"
import { ListCompletedSubQuizzesModule } from "./completed_sub_quiz/list_completed_sub_quizzes/list-completed-sub-quizzes.module"
import { CompleteSuperSkillModule } from "./completed_super_skill/complete_super_skill/complete-super-skill.module"
import { GetCompletedSuperSkillModule } from "./completed_super_skill/get_completed_super_skill/get-completed-super-skill.module"
import { GetSuperSkillDetailsModule } from "./completed_super_skill/get_super_skill_details/get-super-skill-details.module"
import { GetSuperSkillMetadataModule } from "./completed_super_skill/get_super_skill_metadata/get-super-skill-metadata.module"
import { StartSuperSkillModule } from "./completed_super_skill/start_super_skill/start-super-skill.module"
import { CreateEdgeModule } from "./edge/create_edge/create-edge.module"
import { DeleteEdgeModule } from "./edge/delete_edge/delete-edge.module"
import { ListEdgesModule } from "./edge/list_edges/list-edges.module"
import { GetChallengeDetailsModule } from "./enrolled_challenge/get_challenge_details/get-challenge-details.module"
import { GetChallengeMetadataModule } from "./enrolled_challenge/get_challenge_metadata/get-challenge-metadata.module"
import { GetEnrolledChallengeModule } from "./enrolled_challenge/get_enrolled_challenge/get-enrolled-challenge.module"
import { ListChallengesMetadataModule } from "./enrolled_challenge/list_challenges_metadata/list-challenges-metadata.module"
import { ListEnrolledChallengesModule } from "./enrolled_challenge/list_enrolled_challenges/list-enrolled-challenges.module"
import { StartChallengeModule } from "./enrolled_challenge/start_challenge/start-challenge.module"
import { UploadChallengeModule } from "./enrolled_challenge/upload_challenge/upload-challenge.module"
import { GetEnrolledPathModule } from "./enrolled_path/get_enrolled_path/get-enrolled-path.module"
import { ListEnrolledPathActivitiesModule } from "./enrolled_path/list_enrolled_path_activities/list-enrolled-path-activities.module"
import { ListEnrolledPathsModule } from "./enrolled_path/list_enrolled_paths/list-enrolled-paths.module"
import { EventModule } from "./event/event.module"
import { ListCohortEventsModule } from "./event/list_events/list-events.module"
import { GetExplorePathModule } from "./explore_path/get_explore_path/get-explore-path.module"
import { GetExplorePathItemModule } from "./explore_path/get_explore_path_item/get-explore-path-item.module"
import { ListExplorePathItemsModule } from "./explore_path/list_explore_path_items/list-explore-path-items.module"
import { ListExplorePathsModule } from "./explore_path/list_explore_paths/list-explore-paths.module"
import { FileModule } from "./file/file.module"
import { GetFollowUpSessionModule } from "./follow-up_session/get_follow-up_session/get-follow-up-session.module"
import { ListFollowUpSessionsModule } from "./follow-up_session/list_follow-up_sessions/list-follow-up-sessions.module"
import { RemoveFollowUpSessionModule } from "./follow-up_session/remove_follow-up_session/remove-follow-up-session.module"
import { RescheduleFollowUpSessionModule } from "./follow-up_session/reschedule_follow-up_session/reschedule-follow-up-session.module"
import { ScheduleFollowUpSessionModule } from "./follow-up_session/schedule_follow-up_session/schedule-follow-up-session.module"
import { ToggleFollowUpSessionStatusModule } from "./follow-up_session/toggle_follow-up_session_status/toggle-follow-up-session-status.module"
import { GetGraphItemModule } from "./graph/get_graph_item/get-graph-item.module"
import { ListGraphItemsModule } from "./graph/list_graph_items/list-graph-items.module"
import { UpdateGraphItemPositionModule } from "./graph/update_graph_item_position/update-graph-item-position.module"
import { ListJoinedCohortEventModule } from "./joined_cohort/list_joined_cohort_event/list-joined-cohort-event.module"
import { GetMaterialModule } from "./material/get_material/get-material.module"
import { CreatePathModule } from "./path/create_path/create-path.module"
import { GetPathModule } from "./path/get_path/get-path.module"
import { ListPathsModule } from "./path/list_paths/list-paths.module"
import { UpdatePathModule } from "./path/update_path/update-path.module"
import { CreatePathItemModule } from "./path_item/create_path_item/create-path-item.module"
import { GetPathItemModule } from "./path_item/get_path_item/get-path-item.module"
import { InsertPathItemModule } from "./path_item/insert_path_item/insert-path-item.module"
import { ListPathItemsModule } from "./path_item/list_path_items/list-path-items.module"
import { UpdateEMailModule } from "./profile/update_email/update_email.module"
import { UpdateLanguageModule } from "./profile/update_language/update-language.module"
import { UpdatePasswordModule } from "./profile/update_password/update-password.module"
import { UpdateProfileModule } from "./profile/update_profile/update-profile.module"
import { CreateQuizModule } from "./quiz/create_quiz/create-quiz.module"
import { GetQuizModule } from "./quiz/get_quiz/get-quiz.module"
import { UpdateQuizModule } from "./quiz/update_quiz/update-quiz.module"
import { RequestResetPasswordModule } from "./reset_password/request_reset_password/request-reset-password.module"
import { ResetPasswordModule } from "./reset_password/reset_password/reset-password.module"
import { CreateSkillModule } from "./skill/create_skill/create-skill.module"
import { GetSkillModule } from "./skill/get_skill/get-skill.module"
import { UpdateSkillModule } from "./skill/update_skill/update-skill.module"
import { GetStatisticsModule } from "./statistics/get_statistics/get-statistics.module"
import { ListActivitiesModule } from "./student/list_activities/list-activities.module"
import { RegisterModule } from "./student/register/register.module"
import { ListSubQuizzesMetadataModule } from "./sub_quiz_metadata/list_sub_quizzes_metadata/list-sub-quizzes-metadata.module"
import { CreateSuperSkillModule } from "./super_skill/create_super_kill/create-super-skill.module"
import { GetSuperSkillModule } from "./super_skill/get_super_skill/get-super-skill.module"
import { UpdateSuperSkillModule } from "./super_skill/update_super_skill/update-super-skill.module"
import { TranslatorModule } from "./translator/translator.module"
import { GetUserDetailsModule } from "./user/get_user_details/get-user-details.module"
import { ListUsersModule } from "./user/list_users/list-users.module"
import { LoggedUserModule } from "./user/logged_user/logged-user.module"
import { GenerateVoucherModule } from "./voucher/generate_voucher/generate-voucher.module"
import { ListVouchersModule } from "./voucher/list_vouchers/list-vouchers.module"
import { SubmitVoucherModule } from "./voucher/submit_voucher/submit-voucher.module"
import { HandleVoucherRequestModule } from "./voucher_request/handle_voucher_request/handle-voucher-request.module"
import { ListVoucherRequestsModule } from "./voucher_request/list_voucher_requests/list-voucher-requests.module"
import { RequestVoucherModule } from "./voucher_request/request_voucher/request-voucher.module"

const config = ConfigModule.forRoot()

const bullConnection = BullModule.forRoot({
  redis: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
  },
})

const devConnectionString = `mongodb://${process.env.MONGODB_USER}:${process.env.MONGODB_PASS}@${process.env.MONGODB_HOST}:${process.env.MONGODB_PORT}`
const mongodbConnection = MongooseModule.forRoot(
  process.env.ENV === "production"
    ? String(process.env.MONGODB_URL)
    : devConnectionString,
)

@Module({
  imports: [
    SentryModule.forRoot(),
    config,
    bullConnection,
    mongodbConnection,
    FileModule,
    LoginModule,
    LogoutModule,
    RegisterModule,
    RefreshModule,
    LoggedUserModule,
    ConfirmModule,
    RequestConfirmModule,
    GetUserDetailsModule,
    ListUsersModule,
    CreateUserModule,
    ListStudentEnrolledPathsModule,
    RequestResetPasswordModule,
    ResetPasswordModule,
    UpdateEMailModule,
    UpdateLanguageModule,
    UpdatePasswordModule,
    UpdateProfileModule,
    CreateChallengeModule,
    ListChallengesModule,
    UpdateChallengeModule,
    GetChallengeModule,
    GetGraphItemModule,
    ListGraphItemsModule,
    CreateEdgeModule,
    DeleteEdgeModule,
    ListEdgesModule,
    CreateSkillModule,
    GetSkillModule,
    UpdateSkillModule,
    CreateSuperSkillModule,
    GetSuperSkillModule,
    UpdateSuperSkillModule,
    CreateQuizModule,
    GetQuizModule,
    UpdateQuizModule,
    CreateCheckpointModule,
    GetCheckpointModule,
    UpdateCheckpointModule,
    ListSubQuizzesMetadataModule,
    CreateChoiceQuestionModule,
    UpdateChoiceQuestionModule,
    GetChoiceQuestionModule,
    CreatePathModule,
    ListEnrolledPathsModule,
    GetPathModule,
    ListPathsModule,
    UpdatePathModule,
    CreatePathItemModule,
    InsertPathItemModule,
    GetPathItemModule,
    ListPathItemsModule,
    GenerateVoucherModule,
    SubmitVoucherModule,
    GetEnrolledPathModule,
    GetCompletedNodeModule,
    ListCompletedNodesModule,
    GetExplorePathModule,
    ListExplorePathsModule,
    GetExplorePathItemModule,
    ListExplorePathItemsModule,
    CompleteSuperSkillModule,
    GetCompletedSuperSkillModule,
    GetSuperSkillDetailsModule,
    GetSuperSkillMetadataModule,
    CompleteSkillModule,
    GetCompletedSkillModule,
    GetSkillDetailsModule,
    GetSkillMetadataModule,
    StartCheckpointModule,
    UploadCheckpointModule,
    GetCompletedCheckpointModule,
    GetCheckpointDetailsModule,
    GetCheckpointMetadataModule,
    StartQuizModule,
    GetCompletedQuizModule,
    GetQuizDetailsModule,
    GetQuizMetadataModule,
    ListCompletedSubQuizzesModule,
    ListCompletedQuizSubQuizzesMetadataModule,
    CompleteChoiceQuestionModule,
    GetChoiceQuestionDetailsModule,
    GetCompletedChoiceQuestionModule,
    GetStatisticsModule,
    ListChallengesMetadataModule,
    ListEnrolledChallengesModule,
    GetChallengeMetadataModule,
    GetEnrolledChallengeModule,
    GetChallengeDetailsModule,
    StartChallengeModule,
    UploadChallengeModule,
    RateChallengeModule,
    GetChallengeSubmissionModule,
    ListReviewChallengesModule,
    ListChallengeSubmissionsModule,
    GetAffectedCohortPathDetailsModule,
    GetReviewChallengeDetailsModule,
    UpdateGraphItemPositionModule,
    StartSkillModule,
    StartSuperSkillModule,
    RequestVoucherModule,
    ListVoucherRequestsModule,
    HandleVoucherRequestModule,
    ListVouchersModule,
    AddCohortMemberModule,
    CreateCohortModule,
    AddCohortInstructorModule,
    GetCohortDetailsModule,
    UpdateCohortModule,
    DeleteCohortModule,
    ToggleCohortStatusModule,
    ListCohortInstructorsModule,
    ExpelCohortMemberModule,
    ListCohortMembersModule,
    ListAffectedCohortMembersModule,
    ScheduleFollowUpSessionModule,
    ListFollowUpSessionsModule,
    GetFollowUpSessionModule,
    ToggleFollowUpSessionStatusModule,
    RemoveFollowUpSessionModule,
    ScheduleAffectedCohortFollowUpSessionModule,
    RescheduleAffectedCohortFollowUpSessionModule,
    RemoveAffectedCohortFollowUpSessionModule,
    ListAffectedCohortFollowUpSessionsModule,
    GetAffectedCohortFollowUpSessionModule,
    ListAffectedCohortsModule,
    GetAffectedCohortModule,
    ListAffectedCohortInstructorsModule,
    GetCohortMemberModule,
    ExpelCohortInstructorModule,
    GetCohortInstructorModule,
    GetAffectedCohortMemberModule,
    GetAffectedCohortDetailsModule,
    RescheduleFollowUpSessionModule,
    RevealQuestionHintModule,
    ListCohortsModule,
    GetMaterialModule,
    GetAffectedCohortStudentMaterialSubmissionModule,
    ListAffectedCohortMaterialsSubmissionsModule,
    GetAffectedCohortMaterialSubmissionFeedbackModule,
    ListAffectedCohortMaterialsModule,
    GetAffectedCohortMaterialDetailsModule,
    GetAffectedCohortMaterialModule,
    ListAffectedCohortStudentQuizzesSubmissionsModule,
    GetAffectedCohortPathQuizDetailsModule,
    ListAffectedCohortQuizSubQuizzesModule,
    GetAffectedCohortQuizChoiceQuestionModule,
    ToggleAffectedCohortFollowUpSessionStatusModule,
    SubmitMaterialFeedbackModule,
    GetCompletedCheckpointFeedbackModule,
    ListAffectedCohortPathItemsModule,
    CollectAnalyticsDataModule,
    ListActivitiesModule,
    ListEnrolledPathActivitiesModule,
    ListAffectedCohortMemberActivitiesModule,
    TranslatorModule,
    ListAffectedCohortEventsModule,
    ListCohortEventsModule,
    ListJoinedCohortEventModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: AllExceptionFilter,
    },
    ValidateMongoId,
  ],
})
export class AppModule {}
