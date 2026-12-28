; ============================================================
; Horizon MEP AutoCAD LISP Library - Original tools
; File    : 01-duct-size-calc.lsp
; Command : DUCTSIZE
; Usage   : Load with APPLOAD, type DUCTSIZE. Enter airflow
;           (CFM or L/s) and velocity (m/s). Returns required
;           area and suggested round diameter + rectangular
;           options at common aspect ratios. For preliminary
;           sizing only - verify with project standards.
; Units   : Airflow L/s, velocity m/s, size mm
; ============================================================
(defun c:DUCTSIZE (/ q v area dia w h)
  (setq q (getreal "\nAirflow (L/s): "))
  (setq v (getreal "\nDesign velocity (m/s) <5>: "))
  (if (null v) (setq v 5.0))
  (if (and q (> q 0) (> v 0))
    (progn
      (setq area (/ (/ q 1000.0) v))
      (setq dia (* 1000.0 (sqrt (/ (* 4.0 area) pi))))
      (princ (strcat "\nRequired area = " (rtos area 2 4) " m2"))
      (princ (strcat "\nRound duct dia approx = " (rtos dia 2 0) " mm"))
      (foreach ar '(1.0 1.5 2.0 3.0 4.0)
        (setq h (* 1000.0 (sqrt (/ area ar))))
        (setq w (* ar h))
        (princ (strcat "\n  AR " (rtos ar 2 1) ":1  ->  "
                       (rtos w 2 0) " x " (rtos h 2 0) " mm"))
      )
    )
    (princ "\nInvalid input.")
  )
  (princ)
)
(princ "\nDUCTSIZE loaded. Type DUCTSIZE to run.")
(princ)
