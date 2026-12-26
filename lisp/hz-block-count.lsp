;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZCOUNT | MEP | Count selected blocks grouped by name
(vl-load-com)
(defun c:HZCOUNT (/ ss i e name lst pair)
  (setq lst nil)
  (if (setq ss (ssget '((0 . "INSERT"))))
    (progn
      (setq i 0)
      (while (< i (sslength ss))
        (setq e (entget (ssname ss i)) name (cdr (assoc 2 e)))
        (if (setq pair (assoc name lst))
          (setq lst (subst (cons name (1+ (cdr pair))) pair lst))
          (setq lst (cons (cons name 1) lst)))
        (setq i (1+ i)))
      (foreach pair lst
        (princ (strcat "\n" (car pair) " = " (itoa (cdr pair)))))))
  (princ))
