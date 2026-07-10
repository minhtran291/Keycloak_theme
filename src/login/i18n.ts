/* eslint-disable @typescript-eslint/no-unused-vars */
import { i18nBuilder } from "keycloakify/login";
import type { ThemeName } from "../kc.gen";

/** @see: https://docs.keycloakify.dev/features/i18n */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            // invalidUsernameMessage: "Tên đăng nhập hoặc mật khẩu không đúng",
            invalidUserMessage: "Tên đăng nhập hoặc mật khẩu không đúng",

            "error-user-attribute-required": "Vui lòng nhập vào trường này.",
            missingFirstNameMessage: "Vui lòng nhập Tên",
            missingLastNameMessage: "Vui lòng nhập Họ",
            missingEmailMessage: "Vui lòng nhập Email",
            missingUsernameMessage: "Vui lòng nhập tên đăng nhập",
            missingPasswordMessage: "Vui lòng nhập mật khẩu",
            invalidPasswordConfirmMessage: "Mật khẩu xác nhận không khớp",

            usernameExistsMessage: "Tên đăng nhập đã tồn tại",
            emailExistsMessage: "Email đã tồn tại",

            // "error-invalid-email": "Địa chỉ email không hợp lệ",
            // shouldMatchPattern: "Định dạng không hợp lệ",
            invalidEmailMessage: "Địa chỉ email không hợp lệ",

            invalidPasswordMinLengthMessage: "Mật khẩu phải có ít nhất 8 ký tự",
            invalidPasswordMinDigitsMessage: "Mật khẩu phải có ít nhất 1 ký tự số",
            invalidPasswordMinLowerCaseCharsMessage: "Mật khẩu phải có ít nhất 1 ký tự viết hoa",
            invalidPasswordMinUpperCaseCharsMessage: "Mật khẩu phải có ít nhất 1 ký tự viết thường",
            invalidPasswordMinSpecialCharsMessage: "Mật khẩu phải có ít nhất 1 ký tự đặc biệt",

            "error-username-invalid-character": "Giá trị nhập vào có chứa ký tự không hợp lệ",
            "error-person-name-invalid-character": "Giá trị nhập vào có ký chứa ký tự không hợp lệ"
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
