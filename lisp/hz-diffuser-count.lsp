;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZDIFF | MEP/HVAC | Count diffuser blocks and total CFM
(vl-load-com)
(defun c:HZDIFF (/ ss n cfm)
  (if (setq ss (ssget '((0 . "INSERT"))))
    (progn
      (setq n (sslength ss) cfm (getreal "\nCFM per diffuser: "))
      (if cfm (princ (strcat "\nDiffusers=" (itoa n)
                              " Total CFM=" (rtos (* n cfm) 2 0))))))
  (princ))
