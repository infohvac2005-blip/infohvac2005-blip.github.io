; ============================================================
; File    : 04-ahu-fcu-block-insert.lsp
; Command : AHUFCU
; Usage   : Type AHUFCU, choose AHU or FCU, enter length/
;           width, pick point. If a block named AHU or FCU
;           exists it is inserted; otherwise a labelled
;           rectangle placeholder is drawn. Prompt-driven.
; ============================================================
(defun c:AHUFCU (/ typ blk p len wid)
  (initget "AHU FCU")
  (setq typ (getkword "\nEquipment type [AHU/FCU] <AHU>: "))
  (if (null typ) (setq typ "AHU"))
  (setq blk typ)
  (setq p (getpoint "\nInsertion point: "))
  (if p
    (if (tblsearch "BLOCK" blk)
      (command "_.INSERT" blk p 1.0 1.0 0.0)
      (progn
        (setq len (getreal "\nLength: "))
        (setq wid (getreal "\nWidth: "))
        (if (and len wid)
          (progn
            (command "_.RECTANG" p
                     (list (+ (car p) len) (+ (cadr p) wid) 0.0))
            (command "_.TEXT" "_J" "_MC"
                     (list (+ (car p) (/ len 2.0))
                           (+ (cadr p) (/ wid 2.0)) 0.0)
                     (/ wid 6.0) 0.0 typ)
          )
        )
      )
    )
  )
  (princ)
)
(princ "\nAHUFCU loaded.")
(princ)
