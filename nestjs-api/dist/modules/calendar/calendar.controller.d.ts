export declare class CalendarController {
    events(): {
        events: never[];
    };
    scheduleFromText(body: {
        text: string;
    }): {
        parsed: {
            title: string;
            description: string;
        };
        nextStep: string;
    };
}
