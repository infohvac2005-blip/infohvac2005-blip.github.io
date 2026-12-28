; ============================================================
; File    : 03-grille-insert.lsp
; Command : GRILLE
; Usage   : Type GRILLE, enter width/height (mm in drawing
;           units), pick insertion point and rotation.
;           Draws rectangle with cross + label prompt text.
;           No external block required.
; ============================================================
(defun c:GRILLE (/ w h p rot label)
  (setq w (getreal "\nGrille width: "))
  (setq h (getreal "\nGrille height: "))
  (setq p (getpoint "\nInsertion (lower-left): "))
  (setq rot (getangle p "\nRotation angle <0>: "))
  (if (null rot) (setq rot 0.0))
  (setq label (getstring T "\nLabel (e.g. SAG 600x200): "))
  (if (and w h p)
    (progn
      (command "_.RECTANG" p (list (+ (car p) w) (+ (cadr p) h) 0.0))
      (command "_.LINE" p (list (+ (car p) w) (+ (cadr p) h) 0.0) "")
      (command "_.LINE" (list (+ (car p) w) (cadr p) 0.0)
                         (list (car p) (+ (cadr p) h) 0.0) "")
      (if (/= label "")
        (command "_.TEXT" "_J" "_MC"
                 (list (+ (car p) (/ w 2.0)) (+ (cadr p) (/ h 2.0)) 0.0)
                 (/ h 5.0) 0.0 label)
      )
      (princ "\nGrille drawn. Rotate manually if needed.")
    )
  )
  (princ)
)
(princ "\nGRILLE loaded.")
(princ)
