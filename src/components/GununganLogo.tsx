import React from 'react';

interface GununganLogoProps extends React.SVGProps<SVGSVGElement> {
  showText?: boolean;
}

export const GununganLogo: React.FC<GununganLogoProps> = ({ showText = false, className = '', ...props }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg
        viewBox="100 60 400 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        {...props}
      >
        {/* Definitions for gradients and Javanese Kawung background patterns */}
        <defs>
          <linearGradient id="gununganGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dfb45b" />
            <stop offset="30%" stopColor="#cd9f46" />
            <stop offset="70%" stopColor="#b1832b" />
            <stop offset="100%" stopColor="#895f16" />
          </linearGradient>
          
          <linearGradient id="gununganNavyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#19355e" />
            <stop offset="100%" stopColor="#0a1d37" />
          </linearGradient>

          <linearGradient id="monogramGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#dfb45b" />
            <stop offset="100%" stopColor="#cd9f46" />
          </linearGradient>

          {/* Javanese Kawung Batik (Intersecting circles) Pattern */}
          <pattern id="kawungBatik" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="transparent" />
            {/* Intersecting circular rings with elegant low opacity */}
            <circle cx="20" cy="20" r="19.5" stroke="#cc9f45" strokeWidth="0.75" strokeOpacity="0.18" fill="none" />
            <circle cx="0" cy="0" r="19.5" stroke="#cc9f45" strokeWidth="0.75" strokeOpacity="0.18" fill="none" />
            <circle cx="40" cy="0" r="19.5" stroke="#cc9f45" strokeWidth="0.75" strokeOpacity="0.18" fill="none" />
            <circle cx="0" cy="40" r="19.5" stroke="#cc9f45" strokeWidth="0.75" strokeOpacity="0.18" fill="none" />
            <circle cx="40" cy="40" r="19.5" stroke="#cc9f45" strokeWidth="0.75" strokeOpacity="0.18" fill="none" />
            {/* Inner diamond / cross points */}
            <circle cx="20" cy="20" r="1.5" fill="#cc9f45" fillOpacity="0.25" />
            <circle cx="20" cy="0" r="1.5" fill="#cc9f45" fillOpacity="0.25" />
            <circle cx="20" cy="40" r="1.5" fill="#cc9f45" fillOpacity="0.25" />
            <circle cx="0" cy="20" r="1.5" fill="#cc9f45" fillOpacity="0.25" />
            <circle cx="40" cy="20" r="1.5" fill="#cc9f45" fillOpacity="0.25" />
          </pattern>
        </defs>

        {/* ==================== 1. OUTER GUNUNGAN (WAYANG SHAPE) ==================== */}
        
        {/* Glow behind logo */}
        <path
          d="M 300 80
             C 240 180, 140 320, 140 400
             C 140 430, 175 440, 160 470
             C 145 500, 150 520, 165 540
             C 180 560, 220 540, 230 570
             C 240 600, 210 635, 300 645
             C 390 635, 360 600, 370 570
             C 380 540, 420 560, 435 540
             C 450 520, 455 500, 440 470
             C 425 440, 460 430, 460 400
             C 460 320, 360 180, 300 80 Z"
          fill="#102a54"
          fillOpacity="0.03"
          className="blur-md"
        />

        {/* Standard White Fill Body & Main Gold Solid Border */}
        <path
          d="M 300 90
             C 245 185, 145 325, 145 405
             C 145 425, 168 435, 160 460
             C 152 485, 155 505, 170 525
             C 185 545, 215 530, 225 555
             C 235 580, 215 615, 300 625
             C 385 615, 365 580, 375 555
             C 385 530, 415 545, 430 525
             C 445 505, 448 485, 440 460
             C 432 435, 455 425, 455 405
             C 455 325, 355 185, 300 90 Z"
          fill="#ffffff"
          stroke="url(#gununganGoldGrad)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner Secondary Gold Line Border */}
        <path
          d="M 300 108
             C 253 198, 160 330, 160 402
             C 160 417, 180 425, 173 448
             C 166 471, 168 489, 181 506
             C 194 523, 222 511, 231 534
             C 240 557, 222 593, 300 602
             C 378 593, 360 557, 369 534
             C 378 511, 406 523, 419 506
             C 432 489, 434 471, 427 448
             C 420 425, 440 417, 440 402
             C 440 330, 347 198, 300 108 Z"
          fill="url(#kawungBatik)"
          stroke="url(#gununganGoldGrad)"
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />

        {/* ==================== 2. DECORATIVE BACKGROUND FILIGREE ==================== */}
        
        {/* Central Vertical Trunk (Batang Kayon) */}
        <path
          d="M 300 600 L 300 480"
          stroke="url(#gununganGoldGrad)"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Tree of life decorative symmetry curly paths in background */}
        <path
          d="M 300 560 Q 250 565, 210 535 T 180 480"
          stroke="url(#gununganGoldGrad)"
          strokeWidth="1"
          strokeOpacity="0.45"
          fill="none"
        />
        <path
          d="M 300 560 Q 350 565, 390 535 T 420 480"
          stroke="url(#gununganGoldGrad)"
          strokeWidth="1"
          strokeOpacity="0.45"
          fill="none"
        />
        
        {/* Upper Background Elegant Wayang Swirls */}
        <path
          d="M 300 220 C 270 190, 240 160, 240 130 C 240 100, 280 90, 300 90"
          stroke="url(#gununganGoldGrad)"
          strokeWidth="0.75"
          strokeOpacity="0.3"
          fill="none"
        />
        <path
          d="M 300 220 C 330 190, 360 160, 360 130 C 360 100, 320 90, 300 90"
          stroke="url(#gununganGoldGrad)"
          strokeWidth="0.75"
          strokeOpacity="0.3"
          fill="none"
        />

        {/* Symmetric base roots elements */}
        <path
          d="M 300 590 C 270 595, 245 570, 245 550"
          stroke="url(#gununganGoldGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.8"
          fill="none"
        />
        <path
          d="M 300 590 C 330 595, 355 570, 355 550"
          stroke="url(#gununganGoldGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.8"
          fill="none"
        />

        {/* ==================== 3. CENTRAL MONOGRAM EMBLEM (A & S STYLE) ==================== */}
        
        <g id="royal-as-monogram">
          {/* Main "A" Frame Arch - Symmetrical navy solid */}
          <path
            d="M 220 485 
               L 272 268
               C 280 235, 285 230, 300 230
               C 315 230, 320 235, 328 268
               L 380 485
               C 383 495, 390 500, 395 500
               L 364 500
               C 359 500, 354 492, 351 475
               L 333 390
               C 328 368, 325 365, 315 365
               L 285 365
               C 275 365, 272 368, 267 390
               L 249 475
               C 246 492, 241 500, 236 500
               L 205 500
               C 210 500, 217 495, 220 485 Z"
            fill="url(#gununganNavyGrad)"
          />

          {/* Left top wing/serif of the 'A' arch in gold (Golden accent hook) */}
          <path
            d="M 264 275
               C 245 285, 235 305, 238 332
               C 246 348, 266 345, 270 320
               C 274 295, 270 282, 264 275 Z"
            fill="url(#monogramGoldGrad)"
          />

          {/* Beautifully stylized 'S' shape winding through the A frame */}
          {/* Transparent-white line definition overlaid, navy body core */}
          <path
            d="M 334 275
               C 344 295, 326 325, 304 335
               C 282 345, 276 365, 286 395
               C 296 425, 325 435, 346 425
               C 354 421, 358 410, 354 402
               C 350 394, 340 398, 334 400
               C 318 404, 304 400, 302 384
               C 300 372, 310 358, 326 352
               C 342 346, 352 328, 348 308
               C 344 288, 332 268, 308 268
               C 292 268, 281 278, 278 288
               C 281 294, 290 291, 296 288
               C 306 282, 322 282, 328 288"
            fill="url(#gununganNavyGrad)"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Gold dimension curl inside the bottom loop of the 'S' */}
          <path
            d="M 302 384
               C 298 396, 308 412, 326 416
               C 338 420, 344 412, 344 408"
            stroke="url(#monogramGoldGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
      {showText && (
        <div className="text-center mt-3">
          <h1 className="text-xl md:text-2xl font-display font-bold text-brand-primary tracking-tight leading-none">
            Aksara Jawa
          </h1>
          <p className="text-[11px] font-display text-brand-secondary font-extrabold uppercase tracking-widest mt-1">
            Smart Learning
          </p>
        </div>
      )}
    </div>
  );
};
