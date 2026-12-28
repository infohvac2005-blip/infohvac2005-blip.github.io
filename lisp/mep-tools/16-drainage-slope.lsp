; ============================================================
; File    : 16-drainage-slope.lsp
; Command : DRAINSLOPE
; Usage   : Type DRAINSLOPE, enter pipe diameter (mm),
;           length (m), start level. Suggests common
;           minimum slope guidance and computes fall.
;           Verify with local code / project spec.
; ============================================================
(defun c:DRAINSLOPE (/ dia len lvl ratio fall)
  (setq dia (getreal "\nPipe diameter (mm): "))
  (setq len (getreal "\nLength (m): "))
  (setq lvl (getreal "\nStart invert level (m) <0>: "))
  (if (null lvl) (setq lvl 0.0))
  (cond
    ((null dia) (setq ratio nil))
    ((<= dia 75) (setq ratio 40.0))
    ((<= dia 110) (setq ratio 60.0))
    ((<= dia 160) (setq ratio 80.0))
    (t (setq ratio 100.0))
  )
  (if (and dia len ratio)
    (progn
      (setq fall (/ len ratio))
      (princ (strcat "\nSuggested slope 1:" (rtos ratio 2 0)
                     " (" (rtos (/ 100.0 ratio) 2 2) "%)"))
      (princ (strcat "\nFall = " (rtos (* fall 1000.0) 2 0) " mm"))
      (princ (strcat "\nEnd invert = " (rtos (- lvl fall) 2 3) " m"))
      (princ "\nGuidance only - confirm code requirement.")
    )
    (princ "\nInvalid input.")
  )
  (princ)
)
(princ "\nDRAINSLOPE loaded.")
(princ)
