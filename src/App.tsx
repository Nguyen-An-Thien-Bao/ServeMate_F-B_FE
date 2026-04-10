import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { AppRouter } from "./routes";
import { AlertProvider } from "./contexts/alert-context";
import { store } from "./redux/store";
import { queryClient } from "./configs/query-client";
import "./configs/i18n";

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <Provider store={store}>
                <BrowserRouter>
                    <AlertProvider>
                        <AppRouter />
                    </AlertProvider>
                </BrowserRouter>
            </Provider>
        </QueryClientProvider>
    );
}

export default App;
