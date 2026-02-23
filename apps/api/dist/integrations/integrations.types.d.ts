export declare enum IntegrationProvider {
    JIRA = "jira",
    ASANA = "asana",
    TRELLO = "trello",
    LINEAR = "linear",
    GITHUB = "github_issues",
    GOOGLE_CALENDAR = "google_calendar",
    OUTLOOK = "outlook"
}
export declare enum IntegrationStatus {
    CONNECTED = "connected",
    DISCONNECTED = "disconnected"
}
export interface IntegrationRecord {
    id: string;
    provider: IntegrationProvider;
    status: IntegrationStatus;
    scope: string[];
    updatedAt: string;
}
