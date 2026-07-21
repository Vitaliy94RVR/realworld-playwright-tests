export const BASE_URL = 'https://apichallenges.eviltester.com';

export const ENDPOINTS = {
    CHALLENGER: '/challenger',
    CHALLENGES: '/challenges',
    TODOS: '/todos',
    TODO_BY_ID: (id) => `/todos/${id}`,
    HEARTBEAT: '/heartbeat',
};

export const CONTENT_TYPE = {
    JSON: 'application/json',
    XML: 'application/xml',
    TEXT: 'text/plain',
};

export const LIMITS = {
    TITLE_MAX_LENGTH: 50,
    DESCRIPTION_MAX_LENGTH: 200,
    MAX_TODOS_COUNT: 20,
};
