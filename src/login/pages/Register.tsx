import type { JSX } from "keycloakify/tools/JSX";
import { useState, useLayoutEffect } from "react";
import type { LazyOrNot } from "keycloakify/tools/LazyOrNot";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { getKcClsx, type KcClsx } from "keycloakify/login/lib/kcClsx";
import { clsx } from "keycloakify/tools/clsx";
import type { UserProfileFormFieldsProps } from "keycloakify/login/UserProfileFormFieldsProps";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import Header from "../../components/header";

type RegisterProps = PageProps<Extract<KcContext, { pageId: "register.ftl" }>, I18n> & {
    UserProfileFormFields: LazyOrNot<(props: UserProfileFormFieldsProps) => JSX.Element>;
    doMakeUserConfirmPassword: boolean;
};

export default function Register(props: RegisterProps) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes, UserProfileFormFields, doMakeUserConfirmPassword } = props;

    const { kcClsx } = getKcClsx({
        doUseDefaultCss,
        classes
    });

    // const { messageHeader, url, messagesPerField, recaptchaRequired, recaptchaVisible, recaptchaSiteKey, recaptchaAction, termsAcceptanceRequired } =
    //     kcContext;

    const { url, messagesPerField, recaptchaRequired, recaptchaVisible, recaptchaSiteKey, recaptchaAction, termsAcceptanceRequired } =
        kcContext;

    // const { msg, msgStr, advancedMsg } = i18n;

    const { msg, msgStr } = i18n;

    const [isFormSubmittable, setIsFormSubmittable] = useState(false);
    const [areTermsAccepted, setAreTermsAccepted] = useState(false);

    useLayoutEffect(() => {
        (window as any)["onSubmitRecaptcha"] = () => {
            // @ts-expect-error
            document.getElementById("kc-register-form").requestSubmit();
        };

        return () => {
            delete (window as any)["onSubmitRecaptcha"];
        };
    }, []);

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={doUseDefaultCss}
            classes={classes}
            documentTitle="Register"
            headerNode={<Header />}
            displayMessage={messagesPerField.exists("global")}
        >
            <div className="min-h-screen flex">

                <main className="flex-1 flex items-center justify-center bg-gray-100">

                    <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.5)] p-8">

                        <div className="text-center text-4xl font-bold mb-3">Register</div>

                        <form id="kc-register-form" className="" action={url.registrationAction} method="post">
                            <UserProfileFormFields
                                kcContext={kcContext}
                                i18n={i18n}
                                kcClsx={kcClsx}
                                onIsFormSubmittableValueChange={setIsFormSubmittable}
                                doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                            />
                            {termsAcceptanceRequired && (
                                <TermsAcceptance
                                    i18n={i18n}
                                    kcClsx={kcClsx}
                                    messagesPerField={messagesPerField}
                                    areTermsAccepted={areTermsAccepted}
                                    onAreTermsAcceptedValueChange={setAreTermsAccepted}
                                />
                            )}
                            {recaptchaRequired && (recaptchaVisible || recaptchaAction === undefined) && (
                                <div className="form-group">
                                    <div className={kcClsx("kcInputWrapperClass")}>
                                        <div className="g-recaptcha" data-size="compact" data-sitekey={recaptchaSiteKey} data-action={recaptchaAction}></div>
                                    </div>
                                </div>
                            )}
                            <div className={kcClsx("kcFormGroupClass")}>

                                {recaptchaRequired && !recaptchaVisible && recaptchaAction !== undefined ? (
                                    <div id="kc-form-buttons" className={kcClsx("kcFormButtonsClass")}>
                                        <button
                                            className={clsx(
                                                kcClsx("kcButtonClass", "kcButtonPrimaryClass", "kcButtonBlockClass", "kcButtonLargeClass"),
                                                "g-recaptcha"
                                            )}
                                            data-sitekey={recaptchaSiteKey}
                                            data-callback="onSubmitRecaptcha"
                                            data-action={recaptchaAction}
                                            type="submit"
                                        >
                                            {msg("doRegister")}
                                        </button>
                                    </div>
                                ) : (
                                    <div id="kc-form-buttons" className={kcClsx("kcFormButtonsClass")}>
                                        <input
                                            disabled={!isFormSubmittable || (termsAcceptanceRequired && !areTermsAccepted)}
                                            // className={kcClsx("kcButtonClass", "kcButtonPrimaryClass", "kcButtonBlockClass", "kcButtonLargeClass")}
                                            className="
                                                w-full
                                                rounded-lg
                                                bg-blue-600
                                                py-3
                                                font-semibold
                                                text-center
                                                text-white
                                                cursor-pointer
                                                enabled:hover:bg-blue-700
                                                disabled:opacity-70
                                                disabled:cursor-not-allowed
                                                mb-2
                                                mt-1"
                                            type="submit"
                                            value={msgStr("doRegister")}
                                        />
                                    </div>
                                )}

                                <div id="kc-form-options" className="text-center text-blue-700 hover:underline">
                                    <div className={kcClsx("kcFormOptionsWrapperClass")}>
                                        <span>
                                            <a href={url.loginUrl}>{msg("backToLogin")}</a>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </main>
            </div>
        </Template>
    );
}

function TermsAcceptance(props: {
    i18n: I18n;
    kcClsx: KcClsx;
    messagesPerField: Pick<KcContext["messagesPerField"], "existsError" | "get">;
    areTermsAccepted: boolean;
    onAreTermsAcceptedValueChange: (areTermsAccepted: boolean) => void;
}) {
    const { i18n, kcClsx, messagesPerField, areTermsAccepted, onAreTermsAcceptedValueChange } = props;

    const { msg } = i18n;

    return (
        <>
            <div className="form-group">
                <div className={kcClsx("kcInputWrapperClass")}>
                    {msg("termsTitle")}
                    <div id="kc-registration-terms-text">{msg("termsText")}</div>
                </div>
            </div>
            <div className="form-group">
                <div className={kcClsx("kcLabelWrapperClass")}>
                    <input
                        type="checkbox"
                        id="termsAccepted"
                        name="termsAccepted"
                        className={kcClsx("kcCheckboxInputClass")}
                        checked={areTermsAccepted}
                        onChange={e => onAreTermsAcceptedValueChange(e.target.checked)}
                        aria-invalid={messagesPerField.existsError("termsAccepted")}
                    />
                    <label htmlFor="termsAccepted" className={kcClsx("kcLabelClass")}>
                        {msg("acceptTerms")}
                    </label>
                </div>
                {messagesPerField.existsError("termsAccepted") && (
                    <div className={kcClsx("kcLabelWrapperClass")}>
                        <span
                            id="input-error-terms-accepted"
                            className={kcClsx("kcInputErrorMessageClass")}
                            aria-live="polite"
                            dangerouslySetInnerHTML={{
                                __html: kcSanitize(messagesPerField.get("termsAccepted"))
                            }}
                        />
                    </div>
                )}
            </div>
        </>
    );
}
