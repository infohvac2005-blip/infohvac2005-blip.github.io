; ============================================================
; File    : 06-pipe-size.lsp
; Command : PIPESIZE
; Usage   : Type PIPESIZE, enter flow (L/s) and velocity
;           (m/s). Returns internal diameter mm and next
;           common nominal sizes to consider.
; ============================================================
(defun c:PIPESIZE (/ q v area dia sizes s)
  (setq q (getreal "\nFlow (L/s): "))
  (setq v (getreal "\nVelocity (m/s) <1.5>: "))
  (if (null v) (setq v 1.5))
  (if (and q (> q 0) (> v 0))
    (progn
      (setq area (/ (/ q 1000.0) v))
      (setq dia (* 1000.0 (sqrt (/ (* 4.0 area) pi))))
      (princ (strcat "\nRequired ID approx = " (rtos dia 2 1) " mm"))
      (setq sizes '(15 20 25 32 40 50 65 80 100 125 150 200 250 300))
      (princ "\nNominal sizes >= required: ")
      (foreach s sizes
        (if (>= s dia) (princ (strcat (itoa s) " ")))
      )
    )
    (princ "\nInvalid input.")
  )
  (princ)
)
(princ "\nPIPESIZE loaded.")
(princ)
