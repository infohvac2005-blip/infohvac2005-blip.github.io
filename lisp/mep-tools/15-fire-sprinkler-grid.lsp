; ============================================================
; File    : 15-fire-sprinkler-grid.lsp
; Command : SPRINKGRID
; Usage   : Type SPRINKGRID, pick opposite corners of a
;           rectangular room, enter max spacing X/Y.
;           Draws grid points/circles for sprinkler heads.
;           Preliminary layout only - verify hazard class
;           and code spacing before construction.
; ============================================================
(defun c:SPRINKGRID (/ p1 p2 sx sy nx ny i j x y count)
  (setq p1 (getpoint "\nRoom corner 1: "))
  (setq p2 (getcorner p1 "\nRoom corner 2: "))
  (setq sx (getreal "\nMax spacing X: "))
  (setq sy (getreal "\nMax spacing Y: "))
  (if (and p1 p2 sx sy (> sx 0) (> sy 0))
    (progn
      (setq nx (fix (+ (/ (abs (- (car p2) (car p1))) sx) 0.999)))
      (setq ny (fix (+ (/ (abs (- (cadr p2) (cadr p1))) sy) 0.999)))
      (if (< nx 1) (setq nx 1))
      (if (< ny 1) (setq ny 1))
      (setq count 0)
      (setq i 0)
      (while (< i nx)
        (setq j 0)
        (while (< j ny)
          (setq x (+ (min (car p1) (car p2))
                     (* (+ i 0.5) (/ (abs (- (car p2) (car p1))) nx))))
          (setq y (+ (min (cadr p1) (cadr p2))
                     (* (+ j 0.5) (/ (abs (- (cadr p2) (cadr p1))) ny))))
          (command "_.CIRCLE" (list x y 0.0) (/ (min sx sy) 10.0))
          (setq count (1+ count))
          (setq j (1+ j))
        )
        (setq i (1+ i))
      )
      (princ (strcat "\nSprinkler heads placed: " (itoa count)
                     " (" (itoa nx) " x " (itoa ny) ")"))
    )
  )
  (princ)
)
(princ "\nSPRINKGRID loaded.")
(princ)
