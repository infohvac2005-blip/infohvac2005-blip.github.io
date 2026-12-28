; ============================================================
; File    : 08-cable-voltage-drop.lsp
; Command : CABLEVD
; Usage   : Type CABLEVD, choose 1-phase/3-phase, enter
;           current (A), length (m), cable size (mm2),
;           voltage. Copper resistivity 0.0175 ohm.mm2/m.
;           Returns voltage drop V and %.
; ============================================================
(defun c:CABLEVD (/ ph i len size volt r vd)
  (initget "Single Three")
  (setq ph (getkword "\nPhase [Single/Three] <Three>: "))
  (if (null ph) (setq ph "Three"))
  (setq i (getreal "\nCurrent (A): "))
  (setq len (getreal "\nOne-way length (m): "))
  (setq size (getreal "\nCable size (mm2): "))
  (setq volt (getreal "\nSystem voltage (V) <400>: "))
  (if (null volt) (setq volt 400.0))
  (if (and i len size (> size 0))
    (progn
      (setq r (/ (* 0.0175 len) size))
      (if (= ph "Single")
        (setq vd (* 2.0 i r))
        (setq vd (* 1.732 i r))
      )
      (princ (strcat "\nVoltage drop = " (rtos vd 2 2) " V = "
                     (rtos (* 100.0 (/ vd volt)) 2 2) " %"))
      (princ "\nCheck limit per project / code (e.g. 3-5%).")
    )
  )
  (princ)
)
(princ "\nCABLEVD loaded.")
(princ)
