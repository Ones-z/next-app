import * as React from "react";

import {IconSvgProps} from "@/types";

export const Logo: React.FC<IconSvgProps> = ({
                                                 size = 36,
                                                 width,
                                                 height,
                                                 ...props
                                             }) => (
    <svg
        fill="none"
        height={size || height}
        viewBox="0 0 32 32"
        width={size || width}
        {...props}
    >
        <path
            clipRule="evenodd"
            d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
            fill="currentColor"
            fillRule="evenodd"
        />
    </svg>
);

export const DiscordIcon: React.FC<IconSvgProps> = ({
                                                        size = 24,
                                                        width,
                                                        height,
                                                        ...props
                                                    }) => {
    return (
        <svg
            height={size || height}
            viewBox="0 0 24 24"
            width={size || width}
            {...props}
        >
            <path
                d="M14.82 4.26a10.14 10.14 0 0 0-.53 1.1 14.66 14.66 0 0 0-4.58 0 10.14 10.14 0 0 0-.53-1.1 16 16 0 0 0-4.13 1.3 17.33 17.33 0 0 0-3 11.59 16.6 16.6 0 0 0 5.07 2.59A12.89 12.89 0 0 0 8.23 18a9.65 9.65 0 0 1-1.71-.83 3.39 3.39 0 0 0 .42-.33 11.66 11.66 0 0 0 10.12 0q.21.18.42.33a10.84 10.84 0 0 1-1.71.84 12.41 12.41 0 0 0 1.08 1.78 16.44 16.44 0 0 0 5.06-2.59 17.22 17.22 0 0 0-3-11.59 16.09 16.09 0 0 0-4.09-1.35zM8.68 14.81a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.93 1.93 0 0 1 1.8 2 1.93 1.93 0 0 1-1.8 2zm6.64 0a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.92 1.92 0 0 1 1.8 2 1.92 1.92 0 0 1-1.8 2z"
                fill="currentColor"
            />
        </svg>
    );
};

export const TwitterIcon: React.FC<IconSvgProps> = ({
                                                        size = 24,
                                                        width,
                                                        height,
                                                        ...props
                                                    }) => {
    return (
        <svg
            height={size || height}
            viewBox="0 0 24 24"
            width={size || width}
            {...props}
        >
            <path
                d="M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461-2.282 0-4.402-.661-6.186-1.809.324.037.636.05.973.05a8.07 8.07 0 0 0 5.001-1.721 4.036 4.036 0 0 1-3.767-2.793c.249.037.499.062.761.062.361 0 .724-.05 1.061-.137a4.027 4.027 0 0 1-3.23-3.953v-.05c.537.299 1.16.486 1.82.511a4.022 4.022 0 0 1-1.796-3.354c0-.748.199-1.434.548-2.032a11.457 11.457 0 0 0 8.306 4.215c-.062-.3-.1-.611-.1-.923a4.026 4.026 0 0 1 4.028-4.028c1.16 0 2.207.486 2.943 1.272a7.957 7.957 0 0 0 2.556-.973 4.02 4.02 0 0 1-1.771 2.22 8.073 8.073 0 0 0 2.319-.624 8.645 8.645 0 0 1-2.019 2.083z"
                fill="currentColor"
            />
        </svg>
    );
};

export const GithubIcon: React.FC<IconSvgProps> = ({
                                                       size = 24,
                                                       width,
                                                       height,
                                                       ...props
                                                   }) => {
    return (
        <svg
            height={size || height}
            viewBox="0 0 24 24"
            width={size || width}
            {...props}
        >
            <path
                clipRule="evenodd"
                d="M12.026 2c-5.509 0-9.974 4.465-9.974 9.974 0 4.406 2.857 8.145 6.821 9.465.499.09.679-.217.679-.481 0-.237-.008-.865-.011-1.696-2.775.602-3.361-1.338-3.361-1.338-.452-1.152-1.107-1.459-1.107-1.459-.905-.619.069-.605.069-.605 1.002.07 1.527 1.028 1.527 1.028.89 1.524 2.336 1.084 2.902.829.091-.645.351-1.085.635-1.334-2.214-.251-4.542-1.107-4.542-4.93 0-1.087.389-1.979 1.024-2.675-.101-.253-.446-1.268.099-2.64 0 0 .837-.269 2.742 1.021a9.582 9.582 0 0 1 2.496-.336 9.554 9.554 0 0 1 2.496.336c1.906-1.291 2.742-1.021 2.742-1.021.545 1.372.203 2.387.099 2.64.64.696 1.024 1.587 1.024 2.675 0 3.833-2.33 4.675-4.552 4.922.355.308.675.916.675 1.846 0 1.334-.012 2.41-.012 2.737 0 .267.178.577.687.479C19.146 20.115 22 16.379 22 11.974 22 6.465 17.535 2 12.026 2z"
                fill="currentColor"
                fillRule="evenodd"
            />
        </svg>
    );
};

export const MoonFilledIcon = ({
                                   size = 24,
                                   width,
                                   height,
                                   ...props
                               }: IconSvgProps) => (
    <svg
        aria-hidden="true"
        focusable="false"
        height={size || height}
        role="presentation"
        viewBox="0 0 24 24"
        width={size || width}
        {...props}
    >
        <path
            d="M21.53 15.93c-.16-.27-.61-.69-1.73-.49a8.46 8.46 0 01-1.88.13 8.409 8.409 0 01-5.91-2.82 8.068 8.068 0 01-1.44-8.66c.44-1.01.13-1.54-.09-1.76s-.77-.55-1.83-.11a10.318 10.318 0 00-6.32 10.21 10.475 10.475 0 007.04 8.99 10 10 0 002.89.55c.16.01.32.02.48.02a10.5 10.5 0 008.47-4.27c.67-.93.49-1.519.32-1.79z"
            fill="currentColor"
        />
    </svg>
);

export const SunFilledIcon = ({
                                  size = 24,
                                  width,
                                  height,
                                  ...props
                              }: IconSvgProps) => (
    <svg
        aria-hidden="true"
        focusable="false"
        height={size || height}
        role="presentation"
        viewBox="0 0 24 24"
        width={size || width}
        {...props}
    >
        <g fill="orange">
            <path d="M19 12a7 7 0 11-7-7 7 7 0 017 7z"/>
            <path
                d="M12 22.96a.969.969 0 01-1-.96v-.08a1 1 0 012 0 1.038 1.038 0 01-1 1.04zm7.14-2.82a1.024 1.024 0 01-.71-.29l-.13-.13a1 1 0 011.41-1.41l.13.13a1 1 0 010 1.41.984.984 0 01-.7.29zm-14.28 0a1.024 1.024 0 01-.71-.29 1 1 0 010-1.41l.13-.13a1 1 0 011.41 1.41l-.13.13a1 1 0 01-.7.29zM22 13h-.08a1 1 0 010-2 1.038 1.038 0 011.04 1 .969.969 0 01-.96 1zM2.08 13H2a1 1 0 010-2 1.038 1.038 0 011.04 1 .969.969 0 01-.96 1zm16.93-7.01a1.024 1.024 0 01-.71-.29 1 1 0 010-1.41l.13-.13a1 1 0 011.41 1.41l-.13.13a.984.984 0 01-.7.29zm-14.02 0a1.024 1.024 0 01-.71-.29l-.13-.14a1 1 0 011.41-1.41l.13.13a1 1 0 010 1.41.97.97 0 01-.7.3zM12 3.04a.969.969 0 01-1-.96V2a1 1 0 012 0 1.038 1.038 0 01-1 1.04z"/>
        </g>
    </svg>
);

export const HeartFilledIcon = ({
                                    size = 24,
                                    width,
                                    height,
                                    ...props
                                }: IconSvgProps) => (
    <svg
        aria-hidden="true"
        focusable="false"
        height={size || height}
        role="presentation"
        viewBox="0 0 24 24"
        width={size || width}
        {...props}
    >
        <path
            d="M12.62 20.81c-.34.12-.9.12-1.24 0C8.48 19.82 2 15.69 2 8.69 2 5.6 4.49 3.1 7.56 3.1c1.82 0 3.43.88 4.44 2.24a5.53 5.53 0 0 1 4.44-2.24C19.51 3.1 22 5.6 22 8.69c0 7-6.48 11.13-9.38 12.12Z"
            fill="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
        />
    </svg>
);

export const SearchIcon = (props: IconSvgProps) => (
    <svg
        aria-hidden="true"
        fill="none"
        focusable="false"
        height="1em"
        role="presentation"
        viewBox="0 0 24 24"
        width="1em"
        {...props}
    >
        <path
            d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
        />
        <path
            d="M22 22L20 20"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
        />
    </svg>
);

export const CyanCloudIcon: React.FC<IconSvgProps> = ({
                                                          size = 24,
                                                          width,
                                                          height,
                                                          ...props
                                                      }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
            <g fill="none">
                <path fill="url(#SVG3hu2RdmB)"
                      d="M24 9c-6.29 0-11.45 4.84-11.959 11H11.5a8.5 8.5 0 0 0 0 17h25a8.5 8.5 0 0 0 0-17h-.541C35.45 13.84 30.29 9 24 9"/>
                <path fill="url(#SVGcOlLPecK)" fillOpacity="0.3" d="M20 28.5a8.5 8.5 0 1 1-17 0a8.5 8.5 0 0 1 17 0"/>
                <path fill="url(#SVGwGonHcZM)" fillOpacity="0.3"
                      d="M24 33c6.627 0 12-5.373 12-12S30.627 9 24 9c-6.296 0-11.46 4.85-11.96 11.017a8.5 8.5 0 0 1 7.2 12.002C20.7 32.65 22.309 33 24 33"/>
                <path fill="url(#SVGN8BPNKNb)"
                      d="M24 33c6.627 0 12-5.373 12-12S30.627 9 24 9c-6.296 0-11.46 4.85-11.96 11.017a8.5 8.5 0 0 1 7.2 12.002C20.7 32.65 22.309 33 24 33"/>
                <path fill="url(#SVGgjX5EcGo)" fillOpacity="0.5"
                      d="M24 9c-6.29 0-11.45 4.84-11.959 11H11.5a8.5 8.5 0 0 0 0 17h25a8.5 8.5 0 0 0 0-17h-.541C35.45 13.84 30.29 9 24 9"/>
                <defs>
                    <linearGradient id="SVG3hu2RdmB" x1="4.5" x2="22.079" y1="14.25" y2="41.645"
                                    gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0fafff"/>
                        <stop offset="1" stopColor="#367af2"/>
                    </linearGradient>
                    <linearGradient id="SVGcOlLPecK" x1="3" x2="14.46" y1="22.912" y2="33.055"
                                    gradientUnits="userSpaceOnUse">
                        <stop stopColor="#fff"/>
                        <stop offset="1" stopColor="#fcfcfc" stopOpacity="0"/>
                    </linearGradient>
                    <linearGradient id="SVGwGonHcZM" x1="16.193" x2="19.363" y1="10.35" y2="26.899"
                                    gradientUnits="userSpaceOnUse">
                        <stop stopColor="#fff"/>
                        <stop offset="1" stopColor="#fcfcfc" stopOpacity="0"/>
                    </linearGradient>
                    <radialGradient id="SVGN8BPNKNb" cx="0" cy="0" r="1"
                                    gradientTransform="rotate(-22.883 77.27 -17.737)scale(14.6589 13.0847)"
                                    gradientUnits="userSpaceOnUse">
                        <stop offset=".412" stopColor="#2c87f5"/>
                        <stop offset="1" stopColor="#2c87f5" stopOpacity="0"/>
                    </radialGradient>
                    <radialGradient id="SVGgjX5EcGo" cx="0" cy="0" r="1"
                                    gradientTransform="matrix(16.18734 31.02285 -230.48087 120.26209 22.25 7.25)"
                                    gradientUnits="userSpaceOnUse">
                        <stop offset=".5" stopColor="#dd3ce2" stopOpacity="0"/>
                        <stop offset="1" stopColor="#dd3ce2"/>
                    </radialGradient>
                </defs>
            </g>
        </svg>
    );
};

export const WXIcon: React.FC<IconSvgProps> = ({
                                                   size = 24,
                                                   width,
                                                   height,
                                                   ...props
                                               }) => {
    return (
        <svg
            height={size || height}
            viewBox="0 0 24 24"
            width={size || width}
            {...props}
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="23.71" height="20" viewBox="0 0 2048 1728">
                <path fill="#fff"
                      d="M580 429q0-41-25-66t-66-25q-43 0-76 25.5T380 429q0 39 33 64.5t76 25.5q41 0 66-24.5t25-65.5m743 507q0-28-25.5-50t-65.5-22q-27 0-49.5 22.5T1160 936q0 28 22.5 50.5t49.5 22.5q40 0 65.5-22t25.5-51m-236-507q0-41-24.5-66T997 338q-43 0-76 25.5T888 429q0 39 33 64.5t76 25.5q41 0 65.5-24.5T1087 429m635 507q0-28-26-50t-65-22q-27 0-49.5 22.5T1559 936q0 28 22.5 50.5t49.5 22.5q39 0 65-22t26-51m-266-397q-31-4-70-4q-169 0-311 77T851.5 820.5T770 1108q0 78 23 152q-35 3-68 3q-26 0-50-1.5t-55-6.5t-44.5-7t-54.5-10.5t-50-10.5l-253 127l72-218Q0 933 0 646q0-169 97.5-311t264-223.5T725 30q176 0 332.5 66t262 182.5T1456 539m592 561q0 117-68.5 223.5T1794 1517l55 181l-199-109q-150 37-218 37q-169 0-311-70.5T897.5 1364T816 1100t81.5-264T1121 644.5t311-70.5q161 0 303 70.5t227.5 192T2048 1100"/>
            </svg>
        </svg>
    )
}


export const VipIcon: React.FC<IconSvgProps> = ({
                                                    size = 24,
                                                    width,
                                                    height,
                                                    ...props
                                                }) => {
    return (
        <svg
            height={size || height}
            viewBox="0 0 24 24"
            width={size || width}
            {...props}
        >
            <g fill="currentColor">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <g fill="none">
                        <path d="M16 7.5a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0m5 7h-6l-1.5 3l4.5 5l4.5-5z"/>
                        <path stroke="currentColor" strokeLinecap="square" strokeWidth="2"
                              d="M10 15H8a5 5 0 0 0-5 5v1h7.05M16 7.5a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0Z"/>
                        <path stroke="currentColor" strokeWidth="2" d="M21 14.5h-6l-1.5 3l4.5 5l4.5-5z"/>
                    </g>
                </svg>
            </g>
        </svg>
    );
};
export const FilterIcon: React.FC<IconSvgProps> = ({
                                                       size = 24,
                                                       width,
                                                       height,
                                                       ...props
                                                   }) => {
    return (
        <svg
            height={size || height}
            viewBox="0 0 24 24"
            width={size || width}
            {...props}
        >
            <g fill="none" stroke="currentColor" stroke-width="1.5">
                <path
                    d="M22 5.814v.69c0 1.038 0 1.557-.26 1.987s-.733.697-1.682 1.231l-2.913 1.64c-.636.358-.955.538-1.182.735a2.68 2.68 0 0 0-.9 1.49c-.063.285-.063.619-.063 1.286v2.67c0 1.909 0 2.863-.668 3.281s-1.607.05-3.486-.684c-.895-.35-1.342-.524-1.594-.879C9 18.907 9 18.451 9 17.542v-2.67c0-.666 0-1-.064-1.285a2.68 2.68 0 0 0-.898-1.49c-.228-.197-.547-.377-1.183-.735l-2.913-1.64c-.949-.534-1.423-.8-1.682-1.23C2 8.06 2 7.541 2 6.503v-.69"/>
                <path
                    d="M22 5.815c0-1.327 0-1.99-.44-2.403C21.122 3 20.415 3 19 3H5c-1.414 0-2.121 0-2.56.412S2 4.488 2 5.815"
                    opacity="0.5"/>
            </g>
        </svg>
    );
};

export const CollectIcon: React.FC<IconSvgProps> = ({
                                                        size = 24,
                                                        width,
                                                        height,
                                                        ...props
                                                    }) => {
    return (
        <svg
            height={size || height}
            viewBox="0 0 24 24"
            width={size || width}
            {...props}
        >
            <g fill="none" stroke="currentColor" stroke-width="1.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
                    <path fill="#000"
                          d="M15.5 7a2.5 2.5 0 0 1 2.496 2.335l.005.164v6a2.5 2.5 0 0 1-2.336 2.495l-.164.005h-6a2.5 2.5 0 0 1-2.495-2.336l-.005-.164v-6a2.5 2.5 0 0 1 2.336-2.495L9.5 7zm-2.999 2a.5.5 0 0 0-.492.41l-.008.09V12H9.5l-.09.007a.5.5 0 0 0 0 .984l.09.008H12v2.5l.008.09a.5.5 0 0 0 .984 0L13 15.5V13h2.5l.09-.008a.5.5 0 0 0 0-.984L15.5 12H13V9.5l-.008-.09A.5.5 0 0 0 12.5 9m.162-5.306l.048.158l.575 2.147H9.001a3 3 0 0 0-2.995 2.824l-.005.176v5.348a2.5 2.5 0 0 1-2.31-1.683l-.052-.17l-1.553-5.795a2.5 2.5 0 0 1 1.61-3.015l.158-.047l5.795-1.553a2.5 2.5 0 0 1 2.957 1.458z"/>
                </svg>
            </g>
        </svg>
    )
}

export const CompareIcon: React.FC<IconSvgProps> = ({
                                                        size = 24,
                                                        width,
                                                        height,
                                                        ...props
                                                    }) => {
    return (
        <svg
            height={size || height}
            viewBox="0 0 24 24"
            width={size || width}
            {...props}
        >
            <g fill="none" stroke="currentColor" stroke-width="1.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                    <path fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                          d="M18.75 8.75a2.5 2.5 0 0 1 2.5 2.5v6.5a2.5 2.5 0 0 1-2.5 2.5H5.25a2.5 2.5 0 0 1-2.5-2.5v-6.5a2.5 2.5 0 0 1 2.5-2.5zm-2.5 7.5v2.5m0-8v2.5m-8-9.5h2.5m3 0h.5a2 2 0 0 1 2 2v.5m-11-2.5h-.5a2 2 0 0 0-2 2v.5"/>
                </svg>
            </g>
        </svg>
    )
}

export const JobIcon: React.FC<IconSvgProps> = ({
                                             size = 24,
                                             width,
                                             height,
                                             ...props
                                         }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
            <g fill="none">
                <path fill="#66e1ff"
                      d="M19.174 4.826H4.826A3.826 3.826 0 0 0 1 8.652v6.695a3.826 3.826 0 0 0 3.826 3.826h14.348A3.826 3.826 0 0 0 23 15.347V8.652a3.826 3.826 0 0 0-3.826-3.826"/>
                <path fill="#c2f3ff"
                      d="M4.826 4.826A3.826 3.826 0 0 0 1 8.652v6.695a3.817 3.817 0 0 0 3.586 3.803L18.91 4.826z"/>
                <path stroke="#191919" stroke-linecap="round" stroke-linejoin="round"
                      d="M19.174 4.826H4.826A3.826 3.826 0 0 0 1 8.652v6.695a3.826 3.826 0 0 0 3.826 3.826h14.348A3.826 3.826 0 0 0 23 15.347V8.652a3.826 3.826 0 0 0-3.826-3.826"
                      stroke-width="1"/>
                <path fill="#fff"
                      d="M5.782 19.173c.01-.887.193-1.765.54-2.582c.383-.765 1.974-1.291 3.973-2.032c.54-.2.452-1.61.212-1.875a4 4 0 0 1-1.037-3.09A2.607 2.607 0 0 1 12 6.739a2.607 2.607 0 0 1 2.53 2.855a3.98 3.98 0 0 1-1.038 3.091c-.24.264-.328 1.675.212 1.875c2 .74 3.59 1.27 3.973 2.032c.347.817.53 1.695.54 2.582z"/>
                <path stroke="#191919" stroke-linecap="round" stroke-linejoin="round"
                      d="M5.782 19.173c.01-.887.193-1.765.54-2.582c.383-.765 1.974-1.291 3.973-2.032c.54-.2.452-1.61.212-1.875a4 4 0 0 1-1.037-3.09A2.607 2.607 0 0 1 12 6.739a2.607 2.607 0 0 1 2.53 2.855a3.98 3.98 0 0 1-1.038 3.091c-.24.264-.328 1.675.212 1.875c2 .74 3.59 1.27 3.973 2.032c.347.817.53 1.695.54 2.582z"
                      stroke-width="1"/>
            </g>
        </svg>
    )
}
