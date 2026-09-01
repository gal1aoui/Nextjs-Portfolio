"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { Divider } from "@heroui/divider";
import { Button as EditorButton } from "@heroui/button";

import { getResumeFileName } from "@/config/site";
import { fallbackLng, isLanguage } from "@/i18n/settings";
import {
  trackResumePdfOpened,
  trackResumePdfPageChanged,
  trackResumePdfZoom,
  trackResumePdfDownloaded,
  trackResumePdfTimeSpent,
} from "@/lib/analytics";

import { ZoomInIcon, ZoomOutIcon } from "./icons";
import PdfRendererSkeleton from "./pdf-renderer-skeleton";
import { EditorActionIcon } from "./contact/editor/icons";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function ResumeViewer() {
  // The English resume and the French CV are separate documents, so the
  // viewer follows the /[lng] segment the modal was opened from.
  const params = useParams<{ lng?: string }>();
  const language =
    typeof params?.lng === "string" && isLanguage(params.lng)
      ? params.lng
      : fallbackLng;
  const resumeFileName = getResumeFileName(language);
  const resumeUrl = `/${resumeFileName}`;

  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [isPageChanging, setIsPageChanging] = useState(false);
  const [renderedPages, setRenderedPages] = useState<Set<number>>(new Set([1]));
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const pdfOpenTimeRef = useRef<number>(Date.now());
  const previousPageRef = useRef<number>(1);

  // Fit-to-width rendering: pages are drawn at the measured container width
  // (so the resume always fits phones and tablets), and zoom multiplies from
  // that fitted base instead of the PDF's natural ~800px size.
  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const measure = () => setContainerWidth(element.clientWidth);

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const basePageWidth = containerWidth > 0 ? Math.min(containerWidth, 680) : 0;
  const pageWidth = Math.round(basePageWidth * scale);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    trackResumePdfOpened();
    setNumPages(numPages);
    setPageNumber(1);
    setRenderedPages(new Set([1, 2]));
  };

  const changePage = useCallback(
    (newPage: number) => {
      if (newPage < 1 || newPage > numPages || isPageChanging) return;

      setIsPageChanging(true);

      const pagesToRender = new Set(renderedPages);

      pagesToRender.add(newPage);
      if (newPage > 1) pagesToRender.add(newPage - 1);
      if (newPage < numPages) pagesToRender.add(newPage + 1);
      setRenderedPages(pagesToRender);

      setTimeout(() => {
        trackResumePdfPageChanged(previousPageRef.current, newPage, numPages);
        previousPageRef.current = newPage;
        setPageNumber(newPage);
        setIsPageChanging(false);
      }, 50);
    },
    [numPages, isPageChanging, renderedPages],
  );

  const previousPage = () => changePage(pageNumber - 1);
  const nextPage = () => changePage(pageNumber + 1);

  const zoomIn = () => {
    setScale((prev) => {
      const newScale = Math.min(prev + 0.25, 2.5);

      trackResumePdfZoom("in", newScale);

      return newScale;
    });
  };
  const zoomOut = () => {
    setScale((prev) => {
      const newScale = Math.max(prev - 0.25, 0.5);

      trackResumePdfZoom("out", newScale);

      return newScale;
    });
  };
  const resetZoom = () => {
    trackResumePdfZoom("reset", 1.0);
    setScale(1.0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        previousPage();
        trackResumePdfPageChanged(
          pageNumber,
          Math.max(1, pageNumber - 1),
          numPages,
        );
      }
      if (e.key === "ArrowRight") {
        nextPage();
        trackResumePdfPageChanged(
          pageNumber,
          Math.min(numPages, pageNumber + 1),
          numPages,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pageNumber, numPages]);

  const downloadPDF = () => {
    const link = document.createElement("a");

    link.href = resumeUrl;
    link.download = resumeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    trackResumePdfDownloaded();
  };

  // Track time spent on PDF when component unmounts
  useEffect(() => {
    return () => {
      const timeSpentMs = Date.now() - pdfOpenTimeRef.current;
      const timeSpentSeconds = Math.round(timeSpentMs / 1000);

      if (timeSpentSeconds > 2) {
        // Only track if spent more than 2 seconds
        trackResumePdfTimeSpent(timeSpentSeconds);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="flex w-[88vw] max-w-3xl flex-col items-center sm:w-[76vw]"
      >
        <div className="sticky top-2 left-1/2 -translate-x-1/2 z-20">
          <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 bg-default-100/80 backdrop-blur-sm rounded-full shadow-sm">
            <EditorButton
              isIconOnly
              className="rounded-full min-w-8 w-8 h-8 sm:min-w-9 sm:w-9 sm:h-9 bg-transparent"
              isDisabled={scale <= 0.5}
              size="sm"
              startContent={<ZoomOutIcon />}
              onPress={zoomOut}
            />
            <EditorButton
              className="min-w-12 sm:min-w-14 text-xs sm:text-sm"
              size="sm"
              variant="bordered"
              onPress={resetZoom}
            >
              {Math.round(scale * 100)}%
            </EditorButton>
            <EditorButton
              isIconOnly
              className="rounded-full min-w-8 w-8 h-8 sm:min-w-9 sm:w-9 sm:h-9 bg-transparent"
              isDisabled={scale >= 2.5}
              size="sm"
              startContent={<ZoomInIcon />}
              onPress={zoomIn}
            />
            <Divider className="h-6 mx-1" orientation="vertical" />
            <EditorButton
              isIconOnly
              className="rounded-full min-w-8 w-8 h-8 sm:min-w-9 sm:w-9 sm:h-9"
              color="success"
              size="sm"
              startContent={<EditorActionIcon type="downloadFile" />}
              variant="flat"
              onPress={downloadPDF}
            />
          </div>
        </div>
        <div className="relative flex w-full items-center justify-between">
          <EditorButton
            isIconOnly
            className="hidden sm:flex rounded-full absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-default-100/80 backdrop-blur-sm shadow-md"
            isDisabled={pageNumber <= 1 || isPageChanging}
            startContent={<EditorActionIcon type="leftArrow" />}
            onPress={previousPage}
          />
          <div className="w-full max-w-full overflow-auto">
            <div className="mx-auto w-fit shadow-md">
              <Document
                error={
                  <div className="flex items-center w-full justify-center p-20 text-red-500">
                    <p>
                      Failed to load PDF. Please make sure the file exists in
                      the public folder.
                    </p>
                  </div>
                }
                file={resumeUrl}
                loading={<PdfRendererSkeleton />}
                onLoadSuccess={onDocumentLoadSuccess}
              >
                {basePageWidth > 0
                  ? Array.from(renderedPages).map((pageNum) => (
                      <div
                        key={pageNum}
                        className={`${pageNum === pageNumber ? "block" : "hidden"}`}
                      >
                        <Page
                          loading={
                            <div
                              className="flex items-center justify-center"
                              style={{
                                aspectRatio: "1/1.414",
                                width: pageWidth,
                              }}
                            >
                              <div className="animate-pulse text-default-400">
                                Loading...
                              </div>
                            </div>
                          }
                          pageNumber={pageNum}
                          renderAnnotationLayer={false}
                          renderTextLayer={false}
                          width={pageWidth}
                        />
                      </div>
                    ))
                  : null}
              </Document>
            </div>
          </div>
          <EditorButton
            isIconOnly
            className="hidden sm:flex rounded-full absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-default-100/80 backdrop-blur-sm shadow-md"
            isDisabled={pageNumber >= numPages || isPageChanging}
            startContent={<EditorActionIcon type="rightArrow" />}
            onPress={nextPage}
          />
        </div>
        <div className="sticky bottom-2 left-1/2 -translate-x-1/2 z-20">
          <div className="flex items-center gap-4 p-2 bg-default-100/80 backdrop-blur-sm rounded-full shadow-sm">
            <EditorButton
              isIconOnly
              className="sm:hidden rounded-full bg-transparent"
              isDisabled={pageNumber <= 1 || isPageChanging}
              size="sm"
              startContent={<EditorActionIcon type="leftArrow" />}
              onPress={previousPage}
            />

            <div className="flex items-center gap-2">
              {numPages > 0 &&
                Array.from({ length: numPages }, (_, i) => (
                  <button
                    key={i + 1}
                    aria-label={`Go to page ${i + 1}`}
                    className={`
                        w-2 h-2 rounded-full transition-all duration-200
                        ${
                          pageNumber === i + 1
                            ? "bg-primary w-6"
                            : "bg-default-300 hover:bg-default-400"
                        }
                      `}
                    onClick={() => changePage(i + 1)}
                  />
                ))}
            </div>

            <EditorButton
              isIconOnly
              className="sm:hidden rounded-full bg-transparent"
              isDisabled={pageNumber >= numPages || isPageChanging}
              size="sm"
              startContent={<EditorActionIcon type="rightArrow" />}
              onPress={nextPage}
            />
          </div>
        </div>

        {scale > 1 && (
          <p className="sticky bottom-14 left-1/2 -translate-x-1/2 text-xs text-default-400 bg-default-100/80 backdrop-blur-sm px-3 py-1 rounded-full">
            Scroll to pan around
          </p>
        )}
      </div>
    </>
  );
}
