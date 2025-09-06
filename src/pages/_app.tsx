import theme from "@/styles/theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import type { AppProps } from "next/app";
// import '../styles/index.css'
import { Provider } from "react-redux";
import { store } from "@/store";


export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </Provider>

  );
}


// Integratin Redux on this app https://chatgpt.com/c/685e0d88-e8f4-8009-a356-ae7cc5129595