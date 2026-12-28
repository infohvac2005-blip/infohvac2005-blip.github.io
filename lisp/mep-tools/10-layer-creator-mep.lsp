; ============================================================
; File    : 10-layer-creator-mep.lsp
; Command : MEPLAYERS
; Usage   : Type MEPLAYERS. Creates standard MEP layers
;           (HVAC, plumbing, fire, electrical) with colours.
;           Existing layers are left unchanged.
; ============================================================
(defun c:MEPLAYERS (/ layers item)
  (setq layers
    '(("M-HVAC-DUCT" 3) ("M-HVAC-EQUIP" 4) ("M-HVAC-GRILLE" 2)
      ("P-PIPE-CW" 5) ("P-PIPE-HW" 1) ("P-DRAIN" 6)
      ("F-SPRINKLER" 1) ("F-PIPE" 30)
      ("E-CABLE-TRAY" 2) ("E-LIGHTING" 50) ("E-POWER" 1)
      ("M-TEXT" 7) ("M-DIM" 8) ("X-REF" 9))
  )
  (foreach item layers
    (if (null (tblsearch "LAYER" (car item)))
      (command "_.LAYER" "_M" (car item) "_C" (itoa (cadr item)) "" "")
    )
  )
  (princ (strcat "\n" (itoa (length layers)) " MEP layers checked/created."))
  (princ)
)
(princ "\nMEPLAYERS loaded.")
(princ)
