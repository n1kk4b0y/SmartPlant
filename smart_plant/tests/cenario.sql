-- Todos os dados são fictícios. Este script só é aplicado ao PGlite em memória.
INSERT INTO usuarios (nome,vinculo_ifrj,campus,identificador,credencial) VALUES
  ('Ana Exemplo','servidor','Campus de Teste','E01','sem-login'),
  ('Bia Exemplo','estudante','Campus de Teste','E02','sem-login');
INSERT INTO espacos_verdes (nome,categoria,localizacao,culturas_plantios,coordenador_id,area_m2) VALUES
  ('Horta Solar','horta','Pátio A','Couve',1,12.50),
  ('Jardim Azul','jardim','Bloco B','Lavanda',1,7);
INSERT INTO participacoes_espaco (usuario_id,espaco_id,papel,data_inicio,situacao) VALUES
  (1,1,'coordenador','2026-01-10','ativa'), (2,1,'bolsista','2026-02-10','ativa');
INSERT INTO atividades_pontuais (espaco_id,tipo,titulo,data_hora,prioridade,situacao) VALUES
  (1,'plantio','Plantar couve','2026-12-16 09:00','alta','Pendente'),
  (1,'limpeza','Limpar canteiro','2026-12-17 10:30','baixa','Concluída'),
  (2,'manutenção','Podar lavanda','2026-12-18 14:00','alta','Aceita'),
  (2,'mutirão','Reunir equipe','2026-12-19 10:00','média','Cancelada');
INSERT INTO rotinas_rega (espaco_id,dias_semana,horario_turno,orientacoes) VALUES
  (1,'Segunda e quarta','manhã','Regar ao amanhecer');
INSERT INTO ocorrencias_rega (rotina_id,data_prevista,situacao,observacao) VALUES
  (1,'2026-12-14','Atrasada','Canteiro 1'),
  (1,'2026-12-16','Pendente','Canteiro 2'),
  (1,'2026-12-21','Pendente','Canteiro 3'),
  (1,'2026-12-23','Cancelada','Canteiro 4');
