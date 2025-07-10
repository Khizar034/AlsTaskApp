const API = {
    // auth
    LOGIN: '/asm/1.0/user/token',
    USER_DETAILS: '/asm/1.0/user/details',
    LOGOUT: '/asm/1.0/user/logout',
    FORGOT_PASSWORD: '/asm/1.0/request-forgot-password',
    RESET_PASSWORD: '/asm/1.0/confirm-forgot-password',
    NOTIFICATIONS: '/nsm/1.0/logi-tasks/notifications',
    FCM_TOKEN: '/nsm/1.0/notifications/token',
//  Agenda & Tasks
    AGENDA_LIST:'/tmsm/1.0/logi-tasks',
    TASKS_LIST:'/tmsm/1.0/logi-tasks/tasks',
    TASK_DETAIL:'/tmsm/1.0/logi-tasks/detail',
    TASK_OPERATIONS:'/tmsm/1.0/logi-tasks/operations'
  };

  export default API;