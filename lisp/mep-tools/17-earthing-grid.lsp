; ============================================================
; File    : 17-earthing-grid.lsp
; Command : EARTHGRID
; Usage   : Type EARTHGRID, pick opposite corners, enter
;           grid spacing. Draws earthing grid lines and
;           reports total conductor length approx.
;           Preliminary drawing aid only.
; ============================================================
(defun c:EARTHGRID (/ p1 p2 sp x y xmin xmax ymin ymax total)
  (setq p1 (getpoint "\nGrid corner 1: "))
  (setq p2 (getcorner p1 "\nGrid corner 2: "))
  (setq sp (getreal "\nGrid spacing: "))
  (if (and p1 p2 sp (> sp 0))
    (progn
      (setq xmin (min (car p1) (car p2)))
      (setq xmax (max (car p1) (car p2)))
      (setq ymin (min (cadr p1) (cadr p2)))
      (setq ymax (max (cadr p1) (cadr p2)))
      (setq total 0.0)
      (setq x xmin)
      (while (<= x (+ xmax 0.001))
        (command "_.LINE" (list x ymin 0.0) (list x ymax 0.0) "")
        (setq total (+ total (- ymax ymin)))
        (setq x (+ x sp))
      )
      (setq y ymin)
      (while (<= y (+ ymax 0.001))
        (command "_.LINE" (list xmin y 0.0) (list xmax y 0.0) "")
        (setq total (+ total (- xmax xmin)))
        (setq y (+ y sp))
      )
      (princ (strcat "\nEarthing grid drawn. Conductor length approx = "
                     (rtos total 2 2)))
    )
  )
  (princ)
)
(princ "\nEARTHGRID loaded.")
(princ)
