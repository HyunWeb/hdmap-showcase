export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      {/* Header */}
      <header className="px-6 py-5 border-b border-zinc-800">
        <p className="text-xs tracking-widest uppercase text-zinc-500 font-mono">
          Project Demo
        </p>
        <h1 className="text-xl font-semibold text-white mt-1">
          자율 농작업 3D 경로 생성 지원 서비스
        </h1>
      </header>

      {/* Video Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-5xl">
          <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10">
            <iframe
              src="https://www.youtube.com/embed/z4gemGTbQu0?rel=0&modestbranding=1"
              title="HD Map 시연 영상"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Description */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-lg font-medium text-white">
                HD Map 프로젝트 시연
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-xl">
                본 서비스는 정부과제 기반으로 개발되어 접근 권한이 제한된
                환경에서 운영되고 있습니다.
                <br />
                실제 서비스 대신 아래 시연 영상을 통해 주요 기능과 사용자
                흐름을 확인하실 수 있습니다.
              </p>
              <p className="text-sm text-zinc-500">
                원본 서비스:{" "}
                <a
                  href="https://mapviewer.agriai.kr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-white underline underline-offset-2 transition-colors"
                >
                  mapviewer.agriai.kr
                </a>
              </p>
            </div>
            <a
              href="https://youtu.be/z4gemGTbQu0"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors px-4 py-2 text-sm text-zinc-300 font-medium"
            >
              YouTube에서 보기
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-4 border-t border-zinc-800 text-center">
        <p className="text-xs text-zinc-600">
          이 페이지는 포트폴리오 목적으로 제작되었습니다.
        </p>
      </footer>
    </div>
  );
}
