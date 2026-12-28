; ============================================================
; File    : 05-pipe-slope.lsp
; Command : PIPESLOPE
; Usage   : Type PIPESLOPE, enter length (m) and slope
;           ratio 1:X or percent, start level (m).
;           Returns fall and end level.
; ============================================================
(defun c:PIPESLOPE (/ len mode slope fall lvl)
  (setq len (getreal "\nPipe length (m): "))
  (initget "Ratio Percent")
  (setq mode (getkword "\nSlope as [Ratio/Percent] <Ratio>: "))
  (if (null mode) (setq mode "Ratio"))
  (if (= mode "Ratio")
    (progn
      (setq slope (getreal "\nSlope 1 : X, enter X (e.g. 100): "))
      (if (and len slope (> slope 0))
        (setq fall (/ len slope))
      )
    )
    (progn
      (setq slope (getreal "\nSlope (%): "))
      (if (and len slope)
        (setq fall (* len (/ slope 100.0)))
      )
    )
  )
  (setq lvl (getreal "\nStart invert level (m) <0>: "))
  (if (null lvl) (setq lvl 0.0))
  (if fall
    (princ (strcat "\nFall = " (rtos fall 2 3) " m ("
                   (rtos (* fall 1000.0) 2 0) " mm)"
                   "\nEnd level = " (rtos (- lvl fall) 2 3) " m"))
    (princ "\nInvalid input.")
  )
  (princ)
)
(princ "\nPIPESLOPE loaded.")
(princ)
