; ============================================================
; File    : 11-text-height.lsp
; Command : TEXTHT
; Usage   : Type TEXTHT, enter plot scale denominator
;           (e.g. 100 for 1:100) and paper text height mm
;           (e.g. 2.5). Returns model-space height and
;           optionally sets TEXTSIZE.
; ============================================================
(defun c:TEXTHT (/ scale paper model)
  (setq scale (getreal "\nScale denominator (100 = 1:100): "))
  (setq paper (getreal "\nPaper text height (mm) <2.5>: "))
  (if (null paper) (setq paper 2.5))
  (if (and scale (> scale 0))
    (progn
      (setq model (* paper scale))
      (princ (strcat "\nModel text height = " (rtos model 2 1)
                     " (if model units are mm)"))
      (princ (strcat "\nIf model units are metres: "
                     (rtos (/ model 1000.0) 2 3)))
      (setvar "TEXTSIZE" model)
      (princ "\nTEXTSIZE set to model height (mm units).")
    )
  )
  (princ)
)
(princ "\nTEXTHT loaded.")
(princ)
