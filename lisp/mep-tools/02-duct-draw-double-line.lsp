; ============================================================
; File    : 02-duct-draw-double-line.lsp
; Command : DUCT2L
; Usage   : Type DUCT2L, enter duct width (drawing units),
;           pick start and end points. Draws two parallel
;           lines offset +/- width/2 from centreline on
;           layer M-HVAC-DUCT (created if missing).
; ============================================================
(defun hz:ensure-layer (name color / )
  (if (null (tblsearch "LAYER" name))
    (command "_.LAYER" "_M" name "_C" (itoa color) "" "")
  )
)
(defun c:DUCT2L (/ w p1 p2 ang dx dy off a b c d)
  (hz:ensure-layer "M-HVAC-DUCT" 3)
  (setq w (getreal "\nDuct width (drawing units): "))
  (setq p1 (getpoint "\nCentreline start: "))
  (setq p2 (getpoint p1 "\nCentreline end: "))
  (if (and w p1 p2 (> w 0))
    (progn
      (setq ang (angle p1 p2))
      (setq dx (* (/ w 2.0) (cos (+ ang (/ pi 2.0)))))
      (setq dy (* (/ w 2.0) (sin (+ ang (/ pi 2.0)))))
      (setq a (list (+ (car p1) dx) (+ (cadr p1) dy) 0.0))
      (setq b (list (+ (car p2) dx) (+ (cadr p2) dy) 0.0))
      (setq c (list (- (car p1) dx) (- (cadr p1) dy) 0.0))
      (setq d (list (- (car p2) dx) (- (cadr p2) dy) 0.0))
      (command "_.LINE" a b "")
      (command "_.CHPROP" (entlast) "" "_LA" "M-HVAC-DUCT" "")
      (command "_.LINE" c d "")
      (command "_.CHPROP" (entlast) "" "_LA" "M-HVAC-DUCT" "")
      (princ (strcat "\nDuct drawn, width " (rtos w 2 1)
                     ", length " (rtos (distance p1 p2) 2 1)))
    )
    (princ "\nCancelled / invalid.")
  )
  (princ)
)
(princ "\nDUCT2L loaded.")
(princ)
