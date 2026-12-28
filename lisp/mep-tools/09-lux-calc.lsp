; ============================================================
; File    : 09-lux-calc.lsp
; Command : LUXCALC
; Usage   : Type LUXCALC, enter room area (m2), target lux,
;           luminaire lumens, UF, MF. Returns number of
;           fittings required (lumen method, preliminary).
; ============================================================
(defun c:LUXCALC (/ area lux lm uf mf n)
  (setq area (getreal "\nRoom area (m2): "))
  (setq lux (getreal "\nTarget illuminance (lux): "))
  (setq lm (getreal "\nLumens per luminaire: "))
  (setq uf (getreal "\nUtilisation factor UF <0.6>: "))
  (if (null uf) (setq uf 0.6))
  (setq mf (getreal "\nMaintenance factor MF <0.8>: "))
  (if (null mf) (setq mf 0.8))
  (if (and area lux lm (> lm 0) (> uf 0) (> mf 0))
    (progn
      (setq n (/ (* lux area) (* lm uf mf)))
      (princ (strcat "\nFittings required = " (rtos n 2 2)
                     " -> use " (itoa (fix (+ n 0.999))) " nos"))
    )
  )
  (princ)
)
(princ "\nLUXCALC loaded.")
(princ)
