; ============================================================
; File    : 12-block-count.lsp
; Command : BLKCOUNT
; Usage   : Type BLKCOUNT, select objects or press Enter
;           for all. Counts INSERT blocks by name and
;           prints a sorted-by-discovery list.
; ============================================================
(defun c:BLKCOUNT (/ ss i ent data name assocpair counts)
  (princ "\nSelect blocks (Enter = all): ")
  (setq ss (ssget '((0 . "INSERT"))))
  (if (null ss) (setq ss (ssget "_X" '((0 . "INSERT")))))
  (setq counts '())
  (if ss
    (progn
      (setq i 0)
      (while (< i (sslength ss))
        (setq ent (ssname ss i))
        (setq data (entget ent))
        (setq name (cdr (assoc 2 data)))
        (setq assocpair (assoc name counts))
        (if assocpair
          (setq counts (subst (cons name (1+ (cdr assocpair)))
                              assocpair counts))
          (setq counts (cons (cons name 1) counts))
        )
        (setq i (1+ i))
      )
      (princ "\n--- Block count ---")
      (foreach assocpair counts
        (princ (strcat "\n" (car assocpair) " : "
                       (itoa (cdr assocpair))))
      )
      (princ (strcat "\nTotal inserts: " (itoa (sslength ss))))
    )
    (princ "\nNo blocks found.")
  )
  (princ)
)
(princ "\nBLKCOUNT loaded.")
(princ)
