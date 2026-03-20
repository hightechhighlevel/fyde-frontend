interface IWebApp {
    initDataUnsafe: {
        user: {
            id: number;
            first_name: string;
            last_name: string;
            username: string;
            language_code: string;
        };
        start_param: string;
    };
    showAlert: (message: string) => void;
    close: () => void;
}

interface IUseTelegram {
    webApp: IWebApp | undefined;
    user: IWebApp['initDataUnsafe']['user'] | undefined;
    start_param: string | undefined;
    onArgumentResult: (functionName: string, argument: string, result: string | Error) => void;
    onClose: () => void;
    onResult: (functionName: string, result: string | Error) => void;
    onReceivedEvent: (event: string, data: string) => void;
    executeArgumentMethod: (methodName: string, argument: string, method: () => any, ignoreAlert: boolean) => void;
    executeMethod: (methodName: string, method: () => any, ignoreAlert: boolean) => void;
}

export function useTelegram(): IUseTelegram {
    const webApp: IWebApp | undefined = (window as any).Telegram?.WebApp;

    // Provide a robust local fallback when not running inside Telegram
    let user: IWebApp['initDataUnsafe']['user'] | undefined;
    let start_param: string | undefined;

    if (webApp?.initDataUnsafe?.user) {
        user = webApp.initDataUnsafe.user;
        start_param = webApp.initDataUnsafe.start_param;
    } else {
        // Fallback for local development: allow overriding via query params
        const params = new URLSearchParams(window.location.search);
        user = {
            id: Number(params.get('user_id')) || 1001,
            first_name: params.get('first_name') || 'Local',
            last_name: params.get('last_name') || 'User',
            username: params.get('username') || 'local_user',
            language_code: 'en',
        } as any;
        start_param = params.get('start_param') || '';
    }
    const onArgumentResult = (functionName: string, argument: string, result: string | Error) => {
        const message = result instanceof Error ? result.message : result;
        webApp?.showAlert(`${functionName}(${argument}) returned ${message}`);
    };

    const onResult = (functionName: string, result: string | Error) => {
        onArgumentResult(functionName, '', result);
    };

    const onReceivedEvent = (event: string, data: string) => {
        webApp?.showAlert(`received event(${event}) with data(${data})`);
    };

    const onClose = () => {
        webApp?.close();
    };

    const executeArgumentMethod = (methodName: string, argument: string, method: () => any, ignoreAlert: boolean) => {
        try {
            const result = method();
            if (!ignoreAlert) {
                const wrappedResult = `Result: ${result}`;
                onArgumentResult(methodName, argument, wrappedResult);
            }
        } catch (error) {
            onArgumentResult(methodName, argument, "error");
        }
    };

    const executeMethod = (methodName: string, method: () => any, ignoreAlert: boolean) => {
        executeArgumentMethod(methodName, '', method, ignoreAlert);
    };

    return {
        webApp,
        user,
        start_param,
        onArgumentResult,
        onResult,
        onReceivedEvent,
        onClose,
        executeArgumentMethod,
        executeMethod
    };
}