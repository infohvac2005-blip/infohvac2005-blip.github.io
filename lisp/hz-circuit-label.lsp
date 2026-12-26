;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZCIR | Electrical | Insert a circuit label with number and load
(vl-load-com)
(defun c:HZCIR (/ no load pt)
  (setq no (getstring "\nCircuit No: ") load (getreal "\nLoad kW: "))
  (setq pt (getpoint "\nText point: "))
  (if (and pt load)
    (command "_.TEXT" pt "" "" (strcat "CKT " no " - " (rtos load 2 2) " kW")))
  (princ))
