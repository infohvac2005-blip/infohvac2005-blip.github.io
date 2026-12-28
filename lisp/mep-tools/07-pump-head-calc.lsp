; ============================================================
; File    : 07-pump-head-calc.lsp
; Command : PUMPHEAD
; Usage   : Type PUMPHEAD, enter static lift (m), pipe
;           length (m), friction rate (Pa/m or m/m),
;           fittings allowance %, safety %. Returns total
;           head (m) and pressure (kPa approx).
; ============================================================
(defun c:PUMPHEAD (/ stat len fric fit safe fricm total)
  (setq stat (getreal "\nStatic lift (m): "))
  (setq len (getreal "\nEquivalent pipe length (m): "))
  (setq fric (getreal "\nFriction rate (Pa/m) <300>: "))
  (if (null fric) (setq fric 300.0))
  (setq fit (getreal "\nFittings allowance % <20>: "))
  (if (null fit) (setq fit 20.0))
  (setq safe (getreal "\nSafety margin % <10>: "))
  (if (null safe) (setq safe 10.0))
  (if (and stat len)
    (progn
      (setq fricm (/ (* len fric) 9810.0))
      (setq fricm (* fricm (+ 1.0 (/ fit 100.0))))
      (setq total (* (+ stat fricm) (+ 1.0 (/ safe 100.0))))
      (princ (strcat "\nFriction head = " (rtos fricm 2 2) " m"))
      (princ (strcat "\nTotal pump head = " (rtos total 2 2) " m"))
      (princ (strcat "\nApprox pressure = " (rtos (* total 9.81) 2 1) " kPa"))
    )
  )
  (princ)
)
(princ "\nPUMPHEAD loaded.")
(princ)
