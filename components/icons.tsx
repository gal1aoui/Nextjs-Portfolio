import * as React from "react";

import { IconSvgProps } from "@/types";

export const Logo: React.FC<IconSvgProps> = ({
  size = 36,
  width,
  height,
  ...props
}) => (
  <svg fill="current" height={size || height} width={size || width} {...props}>
    <path
      d="M 12.9375 2.277344 C 16.140625 2.277344 19.339844 2.277344 22.640625 2.277344 C 23.554688 4.515625 24.457031 6.730469 25.316406 8.984375 C 26.007812 10.808594 26.726562 12.621094 27.449219 14.433594 C 27.511719 14.59375 27.578125 14.757812 27.644531 14.925781 C 28.042969 15.929688 28.445312 16.933594 28.84375 17.941406 C 29.445312 19.449219 30.046875 20.960938 30.648438 22.472656 C 30.710938 22.632812 30.773438 22.792969 30.839844 22.957031 C 31.621094 24.914062 32.394531 26.875 33.152344 28.839844 C 33.203125 28.976562 33.253906 29.109375 33.308594 29.25 C 33.355469 29.375 33.40625 29.5 33.453125 29.628906 C 33.683594 30.210938 33.933594 30.785156 34.179688 31.355469 C 34.3125 31.726562 34.3125 31.726562 34.3125 32.296875 C 30.972656 32.296875 27.628906 32.296875 24.1875 32.296875 C 23.0625 29.308594 23.0625 29.308594 23.0625 29.023438 C 19.859375 29.023438 16.660156 29.023438 13.359375 29.023438 C 13.742188 27.765625 14.132812 26.523438 14.558594 25.28125 C 14.652344 25 14.75 24.71875 14.84375 24.4375 C 14.902344 24.261719 14.964844 24.082031 15.027344 23.898438 C 15.082031 23.738281 15.136719 23.578125 15.191406 23.414062 C 15.328125 23.046875 15.328125 23.046875 15.46875 22.90625 C 15.855469 22.894531 16.234375 22.890625 16.621094 22.894531 C 16.734375 22.894531 16.851562 22.894531 16.96875 22.894531 C 17.339844 22.894531 17.710938 22.894531 18.078125 22.898438 C 18.328125 22.898438 18.578125 22.898438 18.828125 22.898438 C 19.445312 22.902344 20.058594 22.902344 20.671875 22.90625 C 20.640625 22.832031 20.613281 22.757812 20.582031 22.679688 C 19.480469 19.929688 18.425781 17.160156 17.371094 14.386719 C 16.796875 12.878906 16.21875 11.371094 15.640625 9.867188 C 15.476562 9.433594 15.308594 9 15.144531 8.566406 C 15.089844 8.429688 15.039062 8.292969 14.984375 8.152344 C 14.878906 7.882812 14.777344 7.609375 14.671875 7.339844 C 14.398438 6.625 14.125 5.914062 13.84375 5.203125 C 13.753906 4.980469 13.753906 4.980469 13.664062 4.75 C 13.550781 4.464844 13.4375 4.175781 13.324219 3.890625 C 13.273438 3.761719 13.222656 3.632812 13.167969 3.5 C 13.101562 3.332031 13.101562 3.332031 13.035156 3.15625 C 12.9375 2.84375 12.9375 2.84375 12.9375 2.277344 Z M 12.9375 2.277344 "
      fill="currentColor"
      fillOpacity={1}
      fillRule="nonzero"
      stroke="none"
    />
    <path
      d="M 11.8125 3.699219 C 11.90625 3.699219 12 3.699219 12.09375 3.699219 C 12.191406 3.960938 12.285156 4.222656 12.382812 4.488281 C 12.46875 4.726562 12.558594 4.964844 12.644531 5.203125 C 12.894531 5.878906 13.144531 6.558594 13.386719 7.242188 C 13.882812 8.621094 14.394531 9.964844 15.027344 11.285156 C 16.171875 13.742188 16.777344 15.617188 15.847656 18.246094 C 15.621094 18.859375 15.382812 19.464844 15.132812 20.066406 C 14.664062 21.203125 14.273438 22.359375 13.894531 23.527344 C 13.863281 23.621094 13.832031 23.71875 13.800781 23.816406 C 13.675781 24.199219 13.550781 24.585938 13.425781 24.972656 C 13.214844 25.628906 13 26.285156 12.78125 26.9375 C 12.722656 27.117188 12.664062 27.292969 12.605469 27.472656 C 12.546875 27.644531 12.492188 27.816406 12.433594 27.992188 C 12.015625 29.253906 11.609375 30.511719 11.230469 31.785156 C 11.109375 32.15625 11.109375 32.15625 10.96875 32.296875 C 10.667969 32.308594 10.363281 32.3125 10.0625 32.3125 C 9.921875 32.3125 9.921875 32.3125 9.773438 32.3125 C 9.460938 32.3125 9.148438 32.3125 8.832031 32.3125 C 8.613281 32.308594 8.398438 32.308594 8.179688 32.308594 C 7.605469 32.308594 7.035156 32.308594 6.460938 32.304688 C 5.875 32.304688 5.292969 32.304688 4.707031 32.304688 C 3.558594 32.300781 2.414062 32.300781 1.265625 32.296875 C 2.007812 30.109375 2.796875 27.941406 3.601562 25.773438 C 3.773438 25.308594 3.945312 24.84375 4.113281 24.378906 C 5.035156 21.890625 5.957031 19.402344 6.878906 16.914062 C 7.480469 15.292969 8.082031 13.671875 8.675781 12.050781 C 8.796875 11.71875 8.917969 11.390625 9.039062 11.0625 C 9.398438 10.085938 9.757812 9.113281 10.117188 8.136719 C 10.265625 7.730469 10.414062 7.328125 10.5625 6.925781 C 10.632812 6.734375 10.703125 6.546875 10.773438 6.359375 C 11.101562 5.464844 11.429688 4.570312 11.8125 3.699219 Z M 11.8125 3.699219 "
      fill="currentColor"
      fillOpacity={1}
      fillRule="nonzero"
      stroke="none"
    />
    <path
      d="M 33.890625 31.015625 C 34.171875 31.441406 34.171875 31.441406 34.3125 32.296875 C 30.972656 32.296875 27.628906 32.296875 24.1875 32.296875 C 24.234375 32.15625 24.28125 32.015625 24.328125 31.871094 C 27.53125 31.917969 30.730469 31.964844 34.03125 32.011719 C 33.960938 31.519531 33.960938 31.519531 33.890625 31.015625 Z M 33.890625 31.015625 "
      fill="currentColor"
      fillOpacity={1}
      fillRule="nonzero"
      stroke="none"
    />
    <path
      d="M 12.9375 2.277344 C 16.140625 2.277344 19.339844 2.277344 22.640625 2.277344 C 22.640625 2.371094 22.640625 2.464844 22.640625 2.5625 C 19.53125 2.5625 16.421875 2.5625 13.21875 2.5625 C 13.171875 2.75 13.125 2.9375 13.078125 3.128906 C 13.03125 2.847656 12.984375 2.566406 12.9375 2.277344 Z M 12.9375 2.277344 "
      fill="currentColor"
      fillOpacity={1}
      fillRule="nonzero"
      stroke="none"
    />
    <path
      d="M 11.53125 30.019531 C 11.710938 30.566406 11.59375 30.78125 11.40625 31.320312 C 11.355469 31.472656 11.304688 31.625 11.25 31.78125 C 11.109375 32.15625 11.109375 32.15625 10.96875 32.296875 C 10.667969 32.308594 10.363281 32.3125 10.0625 32.3125 C 9.921875 32.3125 9.921875 32.3125 9.773438 32.3125 C 9.460938 32.3125 9.148438 32.3125 8.832031 32.3125 C 8.613281 32.308594 8.398438 32.308594 8.179688 32.308594 C 7.605469 32.308594 7.035156 32.308594 6.460938 32.304688 C 5.875 32.304688 5.292969 32.304688 4.707031 32.304688 C 3.558594 32.300781 2.414062 32.300781 1.265625 32.296875 C 1.359375 31.96875 1.453125 31.640625 1.546875 31.300781 C 1.707031 31.835938 1.707031 31.835938 1.546875 32.15625 C 4.609375 32.0625 7.671875 31.964844 10.828125 31.871094 C 11.058594 31.257812 11.292969 30.648438 11.53125 30.019531 Z M 11.53125 30.019531 "
      fill="currentColor"
      fillOpacity={1}
      fillRule="nonzero"
      stroke="none"
    />
    <path
      d="M 11.8125 3.699219 C 11.90625 3.699219 12 3.699219 12.09375 3.699219 C 12.1875 4.027344 12.28125 4.355469 12.375 4.695312 C 12.28125 4.648438 12.1875 4.601562 12.09375 4.554688 C 12.09375 4.457031 12.09375 4.363281 12.09375 4.269531 C 12 4.269531 11.90625 4.269531 11.8125 4.269531 C 11.8125 4.363281 11.8125 4.457031 11.8125 4.554688 C 11.71875 4.554688 11.625 4.554688 11.53125 4.554688 C 11.625 4.269531 11.71875 3.988281 11.8125 3.699219 Z M 11.8125 3.699219 "
      fill="currentColor"
      fillOpacity={1}
      fillRule="nonzero"
      stroke="none"
    />
  </svg>
);

export const ExternalLinkIcon: React.FC<IconSvgProps> = ({
  size = 24,
  width,
  height,
  ...props
}) => (
  <svg
    fill="none"
    height={size || height}
    viewBox="0 0 24 24"
    width={size || width}
    {...props}
  >
    <path
      d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
    />
    <path
      d="M15 3h6v6"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
    />
    <path
      d="M10 14 21 3"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
    />
  </svg>
);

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

export const WhatsAppIcon: React.FC<IconSvgProps> = ({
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
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"
        fill="currentColor"
      />
    </svg>
  );
};

export const LinkedInIcon: React.FC<IconSvgProps> = ({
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
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037c-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85c3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065a2.064 2.064 0 1 1 2.063 2.065m1.782 13.019H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export const MediumIcon: React.FC<IconSvgProps> = ({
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
        d="M4.21 0A4.2 4.2 0 0 0 0 4.21v15.58A4.2 4.2 0 0 0 4.21 24h15.58A4.2 4.2 0 0 0 24 19.79v-1.093a5 5 0 0 1-.422.02c-2.577 0-4.027-2.146-4.09-4.832a8 8 0 0 1 .022-.708c.093-1.186.475-2.241 1.105-3.022a3.9 3.9 0 0 1 1.395-1.1c.468-.237 1.127-.367 1.664-.367h.023q.151 0 .303.01V4.211A4.2 4.2 0 0 0 19.79 0Zm.198 5.583h4.165l3.588 8.435l3.59-8.435h3.864v.146l-.019.004c-.705.16-1.063.397-1.063 1.254h-.003l.003 10.274c.06.676.424.885 1.063 1.03l.02.004v.145h-4.923v-.145l.019-.005c.639-.144.994-.353 1.054-1.03V7.267l-4.745 11.15h-.261L6.15 7.569v9.445c0 .857.358 1.094 1.063 1.253l.02.004v.147H4.405v-.147l.019-.004c.705-.16 1.065-.397 1.065-1.253V6.987c0-.857-.358-1.094-1.064-1.254l-.018-.004zm19.25 3.668c-1.086.023-1.733 1.323-1.813 3.124H24V9.298a1.4 1.4 0 0 0-.342-.047m-1.862 3.632c-.1 1.756.86 3.239 2.204 3.634v-3.634z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export const RelatedResumeIcon: React.FC<IconSvgProps> = ({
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
        d="M15.75 2.25H21a.75.75 0 0 1 .75.75v5.25a.75.75 0 0 1-1.5 0V4.81L8.03 17.03a.75.75 0 0 1-1.06-1.06L19.19 3.75h-3.44a.75.75 0 0 1 0-1.5Zm-10.5 4.5a1.5 1.5 0 0 0-1.5 1.5v10.5a1.5 1.5 0 0 0 1.5 1.5h10.5a1.5 1.5 0 0 0 1.5-1.5V10.5a.75.75 0 0 1 1.5 0v8.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V8.25a3 3 0 0 1 3-3h8.25a.75.75 0 0 1 0 1.5H5.25Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export const RelatedContactIcon: React.FC<IconSvgProps> = ({
  size = 24,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeWidth={1.5}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const CopyIcon: React.FC<IconSvgProps> = ({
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
        d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export const CopyCheckIcon: React.FC<IconSvgProps> = ({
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
        d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export const UserIcon: React.FC<IconSvgProps> = ({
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
        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
        fill="currentColor"
        fillRule="evenodd"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const SubjectIcon: React.FC<IconSvgProps> = ({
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
        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12"
        fillRule="evenodd"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const CompanyIcon: React.FC<IconSvgProps> = ({
  size = 24,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const ClockCircleLinearIcon: React.FC<IconSvgProps> = ({
  size = 24,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={size || height}
      role="presentation"
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path
          d="M12 8v4l2.5 2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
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
    fill="currentColor"
    focusable="false"
    height={size || height}
    role="presentation"
    viewBox="0 0 24 24"
    width={size || width}
    {...props}
  >
    <g fill="currentColor">
      <path d="M19 12a7 7 0 11-7-7 7 7 0 017 7z" />
      <path d="M12 22.96a.969.969 0 01-1-.96v-.08a1 1 0 012 0 1.038 1.038 0 01-1 1.04zm7.14-2.82a1.024 1.024 0 01-.71-.29l-.13-.13a1 1 0 011.41-1.41l.13.13a1 1 0 010 1.41.984.984 0 01-.7.29zm-14.28 0a1.024 1.024 0 01-.71-.29 1 1 0 010-1.41l.13-.13a1 1 0 011.41 1.41l-.13.13a1 1 0 01-.7.29zM22 13h-.08a1 1 0 010-2 1.038 1.038 0 011.04 1 .969.969 0 01-.96 1zM2.08 13H2a1 1 0 010-2 1.038 1.038 0 011.04 1 .969.969 0 01-.96 1zm16.93-7.01a1.024 1.024 0 01-.71-.29 1 1 0 010-1.41l.13-.13a1 1 0 011.41 1.41l-.13.13a.984.984 0 01-.7.29zm-14.02 0a1.024 1.024 0 01-.71-.29l-.13-.14a1 1 0 011.41-1.41l.13.13a1 1 0 010 1.41.97.97 0 01-.7.3zM12 3.04a.969.969 0 01-1-.96V2a1 1 0 012 0 1.038 1.038 0 01-1 1.04z" />
    </g>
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

export const ViewIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeWidth={1}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H6.911a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

export const SendIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeWidth={1}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};
export const ZoomOutIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeWidth={1}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </svg>
  );
};

export const ZoomInIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeWidth={1}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </svg>
  );
};

export const MenuIcon: React.FC<IconSvgProps> = ({
  size = 24,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M3 12h18M3 6h18M3 18h18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const AboutIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      height={size || height}
      viewBox="0 0 512 512"
      width={size || width}
      {...props}
    >
      <path
        d="M213.333333,3.55271368e-14 C331.154987,3.55271368e-14 426.666667,95.51168 426.666667,213.333333 C426.666667,331.153707 331.154987,426.666667 213.333333,426.666667 C95.51296,426.666667 3.55271368e-14,331.153707 3.55271368e-14,213.333333 C3.55271368e-14,95.51168 95.51296,3.55271368e-14 213.333333,3.55271368e-14 Z M234.713387,192 L192.04672,192 L192.04672,320 L234.713387,320 L234.713387,192 Z M213.55008,101.333333 C197.99616,101.333333 186.713387,112.5536 186.713387,127.704107 C186.713387,143.46752 197.698773,154.666667 213.55008,154.666667 C228.785067,154.666667 240.04672,143.46752 240.04672,128 C240.04672,112.5536 228.785067,101.333333 213.55008,101.333333 Z"
        fill="currentColor"
      />
    </svg>
  );
};

export const SkillsIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="currentColor"
      height={size || height}
      viewBox="0 0 1920 1920"
      width={size || width}
      {...props}
    >
      <path
        d="M1915.918 737.475c-10.955-33.543-42.014-56.131-77.364-56.131h-612.029l-189.063-582.1v-.112C1026.394 65.588 995.335 43 959.984 43c-35.237 0-66.41 22.588-77.365 56.245L693.443 681.344H81.415c-35.35 0-66.41 22.588-77.365 56.131-10.955 33.544.79 70.137 29.478 91.03l495.247 359.831-189.177 582.212c-10.955 33.657 1.13 70.25 29.817 90.918 14.23 10.278 30.946 15.487 47.66 15.487 16.716 0 33.432-5.21 47.775-15.6l495.134-359.718 495.021 359.718c28.574 20.781 67.087 20.781 95.662.113 28.687-20.668 40.658-57.261 29.703-91.03l-189.176-582.1 495.36-359.83c28.574-20.894 40.433-57.487 29.364-91.03"
        fillRule="evenodd"
      />
    </svg>
  );
};

export const ExperienceIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="currentColor"
      height={size || height}
      viewBox="0 0 100 100"
      width={size || width}
      {...props}
    >
      <path d="M39,32H61a2,2,0,0,0,2-2V26a6,6,0,0,0-6-6H43a6,6,0,0,0-6,6v4A2,2,0,0,0,39,32Z" />
      <path d="M72,25H70a.94.94,0,0,0-1,1v4a8,8,0,0,1-8,8H39a8,8,0,0,1-8-8V26a.94.94,0,0,0-1-1H28a6,6,0,0,0-6,6V74a6,6,0,0,0,6,6H72a6,6,0,0,0,6-6V31A6,6,0,0,0,72,25ZM57,64a2,2,0,0,1-2,2H34.9a2,2,0,0,1-2-2V62a2,2,0,0,1,2-2H55a2,2,0,0,1,2,2ZM67,54a2,2,0,0,1-2,2H34.9a2,2,0,0,1-2-2V52a2,2,0,0,1,2-2H65a2,2,0,0,1,2,2Z" />
    </svg>
  );
};

export const ProjectsIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M3 3H21M12 18L7 21M12 18L17 21M12 18V21M12 18V15M12 15H15.8C16.9201 15 17.4802 15 17.908 14.782C18.2843 14.5903 18.5903 14.2843 18.782 13.908C19 13.4802 19 12.9201 19 11.8V7M12 15H8.2C7.0799 15 6.51984 15 6.09202 14.782C5.71569 14.5903 5.40973 14.2843 5.21799 13.908C5 13.4802 5 12.9201 5 11.8V7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

export const BlogIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      viewBox="0 0 32 32"
      width={size || width}
      {...props}
    >
      <path
        d="M177,270 L163,270 C162.448,270 162,269.553 162,269 C162,268.448 162.448,268 163,268 L177,268 C177.552,268 178,268.448 178,269 C178,269.553 177.552,270 177,270 L177,270 Z M175,276 L165,276 C164.448,276 164,275.553 164,275 C164,274.447 164.448,274 165,274 L175,274 C175.552,274 176,274.447 176,275 C176,275.553 175.552,276 175,276 L175,276 Z M170,257 C161.164,257 154,263.269 154,271 C154,275.419 156.345,279.354 160,281.919 L160,289 L167.009,284.747 C167.979,284.907 168.977,285 170,285 C178.836,285 186,278.732 186,271 C186,263.269 178.836,257 170,257 L170,257 Z"
        fill="currentColor"
        transform="translate(-154.000000, -257.000000)"
      />
    </svg>
  );
};

export const ServicesIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </svg>
  );
};

export const PricingIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      <circle cx="7.5" cy="7.5" fill="currentColor" r=".5" />
    </svg>
  );
};

export const CalculatorIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <rect height="20" rx="2" width="16" x="4" y="2" />
      <line x1="8" x2="16" y1="6" y2="6" />
      <line x1="16" x2="16" y1="14" y2="18" />
      <path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01" />
    </svg>
  );
};

export const BotIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="currentColor"
      height={size || height}
      viewBox="0 0 32 32"
      width={size || width}
      {...props}
    >
      <g>
        <path d="M16,19a6.9908,6.9908,0,0,1-5.833-3.1287l1.666-1.1074a5.0007,5.0007,0,0,0,8.334,0l1.666,1.1074A6.9908,6.9908,0,0,1,16,19Z" />
        <path d="M20,8a2,2,0,1,0,2,2A1.9806,1.9806,0,0,0,20,8Z" />
        <path d="M12,8a2,2,0,1,0,2,2A1.9806,1.9806,0,0,0,12,8Z" />
        <path d="M17.7358,30,16,29l4-7h6a1.9966,1.9966,0,0,0,2-2V6a1.9966,1.9966,0,0,0-2-2H6A1.9966,1.9966,0,0,0,4,6V20a1.9966,1.9966,0,0,0,2,2h9v2H6a3.9993,3.9993,0,0,1-4-4V6A3.9988,3.9988,0,0,1,6,2H26a3.9988,3.9988,0,0,1,4,4V20a3.9993,3.9993,0,0,1-4,4H21.1646Z" />
        <rect fill="none" height={size || height} width={size || width} />
      </g>
    </svg>
  );
};

export const ArrowLeftIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const PlayIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="currentColor"
      height={size || height}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
};

export const PauseIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="currentColor"
      height={size || height}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  );
};

export const StopIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="currentColor"
      height={size || height}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path d="M6 6h12v12H6z" />
    </svg>
  );
};

export const VolumeIcon: React.FC<IconSvgProps> = ({
  size = 20,
  width,
  height,
  ...props
}) => {
  return (
    <svg
      fill="none"
      height={size || height}
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const HomeIcon: React.FC<IconSvgProps> = ({
  size = 24,
  width,
  height,
  ...props
}) => (
  <svg
    fill="none"
    height={size || height}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.8}
    viewBox="0 0 24 24"
    width={size || width}
    {...props}
  >
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5.5 8.5V20a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1V8.5" />
  </svg>
);

export const GlobeIcon: React.FC<IconSvgProps> = ({
  size = 24,
  width,
  height,
  ...props
}) => (
  <svg
    fill="none"
    height={size || height}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.8}
    viewBox="0 0 24 24"
    width={size || width}
    {...props}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.5 2.5 3.75 5.5 3.75 9S14.5 18.5 12 21c-2.5-2.5-3.75-5.5-3.75-9S9.5 5.5 12 3Z" />
  </svg>
);
